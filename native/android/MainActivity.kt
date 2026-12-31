package __PKG__

import android.os.Bundle
import com.getcapacitor.BridgeActivity

class MainActivity : BridgeActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        registerPlugin(IqraSecurePlugin::class.java)
        registerPlugin(IqUpdaterPlugin::class.java)
        super.onCreate(savedInstanceState)
    }
}
