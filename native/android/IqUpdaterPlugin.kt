package __PKG__

import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.core.content.FileProvider
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import kotlin.concurrent.thread

@CapacitorPlugin(name = "IqUpdater")
class IqUpdaterPlugin : Plugin() {
    @PluginMethod
    fun downloadAndInstall(call: PluginCall) {
        val link: String? = call.getString("url")
        if (link == null || !link.startsWith("https://github.com/")) {
            call.reject("bad-url")
            return
        }
        val ctx = context
        if (Build.VERSION.SDK_INT >= 26 && !ctx.packageManager.canRequestPackageInstalls()) {
            try {
                ctx.startActivity(Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + ctx.packageName))
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
            } catch (e: Exception) {
            }
            call.resolve(JSObject().put("status", "needs-permission"))
            return
        }
        thread {
            var c: HttpURLConnection? = null
            try {
                val dir = File(ctx.cacheDir, "updates").apply { mkdirs() }
                val out = File(dir, "IQRA-Vocab.apk").apply { delete() }
                val con = URL(link).openConnection() as HttpURLConnection
                c = con
                con.instanceFollowRedirects = true
                con.connectTimeout = 15000
                con.readTimeout = 30000
                con.connect()
                if (con.responseCode != 200) {
                    call.reject("http-" + con.responseCode)
                } else {
                    val total = con.contentLength
                    var done = 0L
                    var last = -1
                    con.inputStream.use { input ->
                        out.outputStream().use { fo ->
                            val buf = ByteArray(65536)
                            while (true) {
                                val n = input.read(buf)
                                if (n <= 0) break
                                fo.write(buf, 0, n)
                                done += n
                                val pct = if (total > 0) (done * 100 / total).toInt() else -1
                                if (pct != last) {
                                    last = pct
                                    notifyListeners("progress", JSObject().put("percent", pct))
                                }
                            }
                        }
                    }
                    if (done < 1000000) {
                        out.delete()
                        call.reject("too-small")
                    } else {
                        val uri = FileProvider.getUriForFile(ctx, ctx.packageName + ".fileprovider", out)
                        ctx.startActivity(Intent(Intent.ACTION_VIEW)
                            .setDataAndType(uri, "application/vnd.android.package-archive")
                            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK))
                        call.resolve(JSObject().put("status", "installing"))
                    }
                }
            } catch (e: Exception) {
                call.reject("failed")
            } finally {
                c?.disconnect()
            }
        }
    }
}
