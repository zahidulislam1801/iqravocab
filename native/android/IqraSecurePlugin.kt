package __PKG__

import android.view.WindowManager
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "IqraSecure")
class IqraSecurePlugin : Plugin() {
    @PluginMethod
    fun enable(call: PluginCall) = secure(call, true)

    @PluginMethod
    fun disable(call: PluginCall) = secure(call, false)

    private fun secure(call: PluginCall, on: Boolean) {
        val flag = WindowManager.LayoutParams.FLAG_SECURE
        activity.runOnUiThread {
            if (on) activity.window.setFlags(flag, flag) else activity.window.clearFlags(flag)
        }
        call.resolve()
    }
}
