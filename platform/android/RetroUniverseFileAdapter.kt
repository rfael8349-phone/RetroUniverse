package app.retro.universe.importer

// Skeleton contract: wire this adapter to ACTION_OPEN_DOCUMENT /
// ACTION_OPEN_DOCUMENT_TREE and persistable URI permissions in the Android app.
// Copy selected content into app-private storage for durable library ownership.

import android.content.ContentResolver
import android.net.Uri
import java.io.File

class RetroUniverseFileAdapter(private val resolver: ContentResolver) {
    fun copyIntoManagedLibrary(source: Uri, destination: File) {
        destination.parentFile?.mkdirs()
        resolver.openInputStream(source).use { input ->
            requireNotNull(input) { "Unable to open selected document" }
            destination.outputStream().use { output -> input.copyTo(output) }
        }
    }
}
