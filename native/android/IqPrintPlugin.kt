package __PKG__

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.print.PrintAttributes
import android.print.PrintJob
import android.print.PrintManager
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "IqPrint")
class IqPrintPlugin : Plugin() {
    /* prints the current page with Android's own print screen (which can also save a PDF) */
    @PluginMethod
    fun print(call: PluginCall) {
        activity.runOnUiThread {
            try {
                val manager = activity.getSystemService(Context.PRINT_SERVICE) as PrintManager
                val adapter = bridge.webView.createPrintDocumentAdapter("IQRA Vocab")
                val job = manager.print("IQRA Vocab", adapter, PrintAttributes.Builder().build())
                waitFor(job, call)
            } catch (e: Exception) {
                call.reject("print-failed")
            }
        }
    }

    /* answer only when the job has ended, so the page keeps its print layout until then */
    private fun waitFor(job: PrintJob, call: PluginCall) {
        val handler = Handler(Looper.getMainLooper())
        handler.postDelayed(object : Runnable {
            override fun run() {
                if (job.isCompleted || job.isCancelled || job.isFailed || job.isQueued || job.isStarted) {
                    call.resolve()
                } else {
                    handler.postDelayed(this, 1000)
                }
            }
        }, 1000)
    }
}
