# Universal Importer

## Accepted initial inputs
- `.nes`, `.gba`, `.sfc`
- `.zip`, `.7z`

Extensions are hints only. Validate internal signatures/headers and size before accepting.

## Pipeline
1. FilePickerAdapter returns read streams/URLs and permission handles.
2. Intake records source name, source size, and stable permission if available.
3. ArchiveInspector lists entries without extracting all content.
4. User chooses candidate game files from archive listings.
5. RomDetector validates format signatures and system.
6. HashService computes SHA-256; optional CRC32 for known database matching.
7. MetadataMatcher queries configured metadata sources; unknown region/version remains unknown.
8. DuplicateResolver checks hashes and asks before replacing/keeping another copy.
9. LibraryInstaller stages, validates, then commits to app-managed storage.
10. ImportReport records imported, skipped, duplicate, unsupported, corrupt, and failed items.

## Implemented foundation

- `archiveSafety.ts` validates entry paths, duplicate names, symlinks, encryption flags, per-file size, total expanded size, archive size, and compression ratio before extraction.
- Vitest cases cover traversal attempts, symlinks, compression bombs, expanded-size limits, and encrypted entries.
- This module inspects metadata supplied by an archive reader; it is not itself a ZIP/7Z decoder or extractor.
- ZIP and 7Z reader adapters, streaming extraction, hashing, and end-to-end platform integration remain pending.

## Archive safety
- ZIP and 7z extraction must prevent path traversal and absolute paths.
- Reject symlinks or entries escaping the staging directory.
- Enforce configurable maximum entry count, nesting depth, compressed size, expanded size, and compression ratio.
- Do not automatically execute archive contents.
- Do not recursively unpack nested archives by default.
- Handle encrypted archives by asking the user for a password; never store it.
- Preserve the original archive only when the user requests it.
- Cancellation must remove incomplete staging data without damaging existing library entries.

## Platform adapters
iOS: UIDocumentPickerViewController / SwiftUI fileImporter and security-scoped URLs; copy into app container for durable ownership.
Android: ACTION_OPEN_DOCUMENT / ACTION_OPEN_DOCUMENT_TREE with persistable URI permission; copy selected content into app-private storage.

## Metadata
Use file hashes and known database identifiers where available. Filename matching is fallback only. Never infer region/version with certainty from a filename alone. Metadata and artwork providers must be configurable and their terms/quotas reviewed.

## Test fixtures
Use original homebrew test ROMs created specifically for this project or fixtures with explicit redistribution permission. Do not commit commercial ROMs or BIOS images.
