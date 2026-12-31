package __PKG__

import android.graphics.Color
import android.view.HapticFeedbackConstants
import androidx.core.view.WindowCompat
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "IqFeel")
class IqFeelPlugin : Plugin() {
    /* light tap; follows the phone's own touch-feedback setting, needs no permission */
    @PluginMethod
    fun tick(call: PluginCall) {
        activity.runOnUiThread {
            bridge.webView.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY)
            call.resolve()
        }
    }

    /* status and navigation bar take the page colour */
    @Suppress("DEPRECATION")
    @PluginMethod
    fun bars(call: PluginCall) {
        val r = call.getInt("r") ?: return call.reject("no-colour")
        val g = call.getInt("g") ?: return call.reject("no-colour")
        val b = call.getInt("b") ?: return call.reject("no-colour")
        activity.runOnUiThread {
            val w = activity.window
            val colour = Color.rgb(r, g, b)
            val light = (299 * r + 587 * g + 114 * b) / 1000 > 150
            w.statusBarColor = colour
            val c = WindowCompat.getInsetsController(w, w.decorView)
            c.isAppearanceLightStatusBars = light
            if (android.os.Build.VERSION.SDK_INT >= 26) {
                w.navigationBarColor = colour
                c.isAppearanceLightNavigationBars = light
            }
            call.resolve()
        }
    }
}
