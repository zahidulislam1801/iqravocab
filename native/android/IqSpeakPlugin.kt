package __PKG__

import android.speech.tts.TextToSpeech
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import java.util.Locale

@CapacitorPlugin(name = "IqSpeak")
class IqSpeakPlugin : Plugin() {
    private var tts: TextToSpeech? = null
    private var ready = false

    override fun load() {
        tts = TextToSpeech(context) { status ->
            if (status == TextToSpeech.SUCCESS) {
                tts?.setLanguage(Locale.US)
                ready = true
            }
        }
    }

    @PluginMethod
    fun speak(call: PluginCall) {
        val text = call.getString("text") ?: return call.reject("no-text")
        if (!ready) return call.reject("not-ready")
        tts?.setSpeechRate(call.getFloat("rate") ?: 0.9f)
        tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "iq")
        call.resolve()
    }

    @PluginMethod
    fun stop(call: PluginCall) {
        tts?.stop()
        call.resolve()
    }

    override fun handleOnDestroy() {
        tts?.shutdown()
    }
}
