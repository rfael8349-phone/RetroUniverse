export type SupportedRomSystem = "nes" | "gba" | "snes";
export type ArchiveFormat = "zip" | "7z";

export interface ImportSource {
  displayName: string;
  sizeBytes?: number;
  /** Platform adapter owns access to the underlying URL/URI/stream. */
  opaqueHandle: unknown;
}

export interface ArchiveEntry {
  path: string;
  sizeBytes: number;
  compressedSizeBytes?: number;
  isDirectory: boolean;
  isSymlink?: boolean;
  encrypted?: boolean;
}

export interface DetectedRom {
  system: SupportedRomSystem;
  extension: ".nes" | ".gba" | ".sfc";
  confidence: "verified-header" | "extension-only";
  warnings: string[];
}

export interface ImportCandidate {
  sourcePath: string;
  displayName: string;
  sizeBytes: number;
  detected: DetectedRom | null;
  status: "ready" | "unsupported" | "invalid" | "needs-review";
}

export interface ImportLimits {
  maxArchiveEntries: number;
  maxExpandedBytes: number;
  maxSingleFileBytes: number;
  maxNestingDepth: number;
}

export const DEFAULT_IMPORT_LIMITS: ImportLimits = {
  maxArchiveEntries: 2000,
  maxExpandedBytes: 2 * 1024 * 1024 * 1024,
  maxSingleFileBytes: 512 * 1024 * 1024,
  maxNestingDepth: 1
};
