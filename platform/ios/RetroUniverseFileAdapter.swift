import Foundation
import UniformTypeIdentifiers

/// Skeleton contract for the iOS document-picker adapter.
/// The production implementation must retain security-scoped access while reading
/// and copy accepted files into the app's managed library before access expires.
final class RetroUniverseFileAdapter {
    func copyIntoManagedLibrary(sourceURL: URL, destinationURL: URL) throws {
        let didAccess = sourceURL.startAccessingSecurityScopedResource()
        defer {
            if didAccess { sourceURL.stopAccessingSecurityScopedResource() }
        }
        try FileManager.default.createDirectory(
            at: destinationURL.deletingLastPathComponent(),
            withIntermediateDirectories: true
        )
        if FileManager.default.fileExists(atPath: destinationURL.path) {
            throw CocoaError(.fileWriteFileExists)
        }
        try FileManager.default.copyItem(at: sourceURL, to: destinationURL)
    }
}
