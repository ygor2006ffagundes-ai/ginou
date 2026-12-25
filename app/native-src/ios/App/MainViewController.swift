import UIKit
import Capacitor

/// Registers Ginou's own native plugins with the Capacitor bridge.
class MainViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(RestTimerPlugin())
        bridge?.registerPluginInstance(HealthPlugin())
    }
}
