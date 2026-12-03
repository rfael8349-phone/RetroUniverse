import { describe, expect, it } from "vitest";
import {
  inspectArchiveEntries,
  normalizeArchivePath
} from "../../shared/importer/src/archiveSafety";
import type { ArchiveEntry } from "../../shared/importer/src/types";

const file = (path: string, sizeBytes = 100, compressedSizeBytes = 50): ArchiveEntry => ({
  path, sizeBytes, compressedSizeBytes, isDirectory: false
});

describe("normalizeArchivePath", () => {
  it("normalizes safe nested paths", () => {
    expect(normalizeArchivePath("folder\\game.nes")).toBe("folder/game.nes");
  });

  it.each(["../escape.nes", "folder/../../escape.nes", "/root/game.nes", "C:\\game.nes", ""])(
    "rejects unsafe path %s", path => {
      expect(normalizeArchivePath(path)).toBeNull();
    }
  );
});

describe("inspectArchiveEntries", () => {
  it("accepts a safe ROM entry", () => {
    const report = inspectArchiveEntries([file("games/demo.nes")], 50);
    expect(report.accepted).toHaveLength(1);
    expect(report.rejected).toHaveLength(0);
  });

  it("rejects path traversal and symlinks", () => {
    const link = { ...file("link.nes"), isSymlink: true };
    const report = inspectArchiveEntries([file("../escape.nes"), link], 100);
    expect(report.rejected.map(item => item.code)).toEqual(["unsafe-path", "symlink"]);
  });

  it("rejects a suspicious compression ratio", () => {
    const report = inspectArchiveEntries([file("bomb.bin", 50_000_000, 1)], 1);
    expect(report.rejected[0]?.code).toBe("compression-ratio");
  });

  it("stops the archive when the expanded total exceeds its limit", () => {
    const report = inspectArchiveEntries(
      [file("one.nes", 60, 30), file("two.nes", 60, 30)],
      60,
      { maxArchiveEntries: 10, maxExpandedBytes: 100, maxSingleFileBytes: 100,
        maxNestingDepth: 1, maxArchiveBytes: 1000, maxCompressionRatio: 200 }
    );
    expect(report.fatalError).toBe("expanded-size-limit");
    expect(report.accepted).toHaveLength(0);
  });

  it("marks encrypted entries for a password prompt", () => {
    const encrypted = { ...file("locked.nes"), encrypted: true };
    const report = inspectArchiveEntries([encrypted], 50);
    expect(report.requiresPassword).toBe(true);
    expect(report.rejected[0]?.code).toBe("encrypted");
  });
});
