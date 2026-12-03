import type { DetectedRom } from "./types";

const EXTENSIONS: Record<string, DetectedRom["system"]> = {
  ".nes": "nes",
  ".gba": "gba",
  ".sfc": "snes",
  ".smc": "snes"
};

export function extensionOf(path: string): string {
  const name = path.split(/[\\/]/).pop() ?? path;
  const dot = name.lastIndexOf(".");
  return dot >= 0 ? name.slice(dot).toLowerCase() : "";
}

/**
 * Conservative first-pass detector.
 * Production validation must inspect system headers/checksums; extensions alone
 * are never sufficient to mark a ROM as verified.
 */
export function detectRom(path: string, header?: Uint8Array): DetectedRom | null {
  const ext = extensionOf(path);
  const system = EXTENSIONS[ext];
  if (!system) return null;

  if (system === "nes" && header && header.length >= 4) {
    const valid = header[0] === 0x4e && header[1] === 0x45 &&
      header[2] === 0x53 && header[3] === 0x1a;
    if (!valid) return {
      system, extension: ".nes", confidence: "extension-only",
      warnings: ["NES header signature not found; manual review required."]
    };
    return { system, extension: ".nes", confidence: "verified-header", warnings: [] };
  }

  const normalizedExtension = system === "snes" ? ".sfc" : ext as DetectedRom["extension"];
  return {
    system,
    extension: normalizedExtension,
    confidence: "extension-only",
    warnings: ["Header validation and database matching are not implemented yet."]
  };
}
