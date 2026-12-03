import {
  DEFAULT_IMPORT_LIMITS,
  type ArchiveEntry,
  type ImportLimits
} from "./types";

export type ArchiveRejectionCode =
  | "unsafe-path"
  | "symlink"
  | "encrypted"
  | "duplicate-path"
  | "file-too-large"
  | "compression-ratio"
  | "invalid-size";

export interface RejectedArchiveEntry {
  entry: ArchiveEntry;
  code: ArchiveRejectionCode;
  reason: string;
}

export interface ArchiveInspection {
  accepted: ArchiveEntry[];
  rejected: RejectedArchiveEntry[];
  expandedBytes: number;
  requiresPassword: boolean;
  fatalError?: "too-many-entries" | "archive-too-large" | "expanded-size-limit";
}

export interface ArchiveSafetyLimits extends ImportLimits {
  maxArchiveBytes: number;
  maxCompressionRatio: number;
}

export const DEFAULT_ARCHIVE_SAFETY_LIMITS: ArchiveSafetyLimits = {
  ...DEFAULT_IMPORT_LIMITS,
  maxArchiveBytes: 1024 * 1024 * 1024,
  maxCompressionRatio: 200
};

/** Normalize only for comparison/storage. Never use an unchecked archive path on disk. */
export function normalizeArchivePath(path: string): string | null {
  if (!path || path.includes("\\0")) return null;
  const slashPath = path.replace(/\\/g, "/");

  if (slashPath.startsWith("/") || slashPath.startsWith("//")) return null;
  if (/^[a-zA-Z]:/.test(slashPath)) return null;

  const segments = slashPath.split("/");
  if (segments.some(segment => segment === ".." || segment === ".")) return null;

  return segments.filter(Boolean).join("/");
}

/**
 * Validates archive directory metadata before any extraction occurs.
 * The caller must still extract into a private staging directory and verify
 * the resolved destination remains inside that directory.
 */
export function inspectArchiveEntries(
  entries: ArchiveEntry[],
  compressedArchiveBytes: number,
  limits: ArchiveSafetyLimits = DEFAULT_ARCHIVE_SAFETY_LIMITS
): ArchiveInspection {
  const result: ArchiveInspection = {
    accepted: [],
    rejected: [],
    expandedBytes: 0,
    requiresPassword: false
  };

  if (entries.length > limits.maxArchiveEntries) {
    result.fatalError = "too-many-entries";
    return result;
  }

  if (!Number.isFinite(compressedArchiveBytes) ||
      compressedArchiveBytes < 0 ||
      compressedArchiveBytes > limits.maxArchiveBytes) {
    result.fatalError = "archive-too-large";
    return result;
  }

  const seen = new Set<string>();

  for (const entry of entries) {
    const reject = (code: ArchiveRejectionCode, reason: string) => {
      result.rejected.push({ entry, code, reason });
    };

    const normalized = normalizeArchivePath(entry.path);
    if (normalized === null) {
      reject("unsafe-path", "La ruta es absoluta, contiene traversal o no es válida.");
      continue;
    }

    if (entry.isSymlink) {
      reject("symlink", "No se permiten enlaces simbólicos dentro del archivo.");
      continue;
    }

    if (entry.encrypted) {
      result.requiresPassword = true;
      reject("encrypted", "La entrada está cifrada; solicita la contraseña sin almacenarla.");
      continue;
    }

    const key = normalized.toLocaleLowerCase("en-US");
    if (seen.has(key)) {
      reject("duplicate-path", "La ruta está duplicada o colisiona por mayúsculas/minúsculas.");
      continue;
    }
    seen.add(key);

    if (!Number.isSafeInteger(entry.sizeBytes) || entry.sizeBytes < 0 ||
        (entry.compressedSizeBytes !== undefined &&
         (!Number.isSafeInteger(entry.compressedSizeBytes) || entry.compressedSizeBytes < 0))) {
      reject("invalid-size", "El archivo declara tamaños inválidos.");
      continue;
    }

    if (entry.isDirectory) {
      result.accepted.push({ ...entry, path: normalized });
      continue;
    }

    if (entry.sizeBytes > limits.maxSingleFileBytes) {
      reject("file-too-large", "El archivo supera el límite por elemento.");
      continue;
    }

    if (entry.compressedSizeBytes !== undefined) {
      const compressed = entry.compressedSizeBytes;
      const ratio = entry.sizeBytes === 0
        ? 1
        : compressed === 0 ? Number.POSITIVE_INFINITY : entry.sizeBytes / compressed;

      if (ratio > limits.maxCompressionRatio) {
        reject("compression-ratio", "La relación de compresión supera el límite anti-bomba.");
        continue;
      }
    }

    if (result.expandedBytes + entry.sizeBytes > limits.maxExpandedBytes) {
      result.fatalError = "expanded-size-limit";
      result.accepted = [];
      result.expandedBytes = 0;
      return result;
    }

    result.expandedBytes += entry.sizeBytes;
    result.accepted.push({ ...entry, path: normalized });
  }

  return result;
}
