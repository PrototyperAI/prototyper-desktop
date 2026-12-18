import AppKit
import CanopyCore
import Combine

/// Tells the person when a newer version is out: a line at the top of the menu and in Settings, with a link to the
/// release page. Asks GitHub soon after launch and then once a day, while Settings' switch is on. Installs nothing.
@MainActor
final class UpdateNotice: ObservableObject {
    static let shared = UpdateNotice()

    /// The newer release, once one is found.
    @Published private(set) var release: Updates.Release?
    @Published private(set) var checking = false
    @Published private(set) var lastChecked: Date? = UserDefaults.standard.object(forKey: "updates.lastChecked") as? Date

    /// This build's version, from its Info.plist. A run straight from `swift build` has none, so it never checks.
    let current = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String

    private var timer: Timer?
    private var subscriptions = Set<AnyCancellable>()

    /// Starts the daily check, and stops it while the switch is off.
    func start(_ settings: Settings) {
        settings.$checkUpdates.removeDuplicates().sink { [weak self] on in
            guard let self else { return }
            timer?.invalidate(); timer = nil
            guard on else { release = nil; return }
            // Not straight away: launching shouldn't wait on the network, and a quick relaunch shouldn't ask again.
            DispatchQueue.main.asyncAfter(deadline: .now() + 20) { [weak self] in self?.checkIfDue() }
            timer = Timer.scheduledTimer(withTimeInterval: 3600, repeats: true) { [weak self] _ in
                Task { @MainActor in self?.checkIfDue() }
            }
        }.store(in: &subscriptions)
    }

    private func checkIfDue() {
        guard Settings.shared.checkUpdates else { return }
        if let lastChecked, Date().timeIntervalSince(lastChecked) < 23 * 3600 { return }
        check()
    }

    /// Asks now (Settings' "Check Now").
    func check() {
        guard let current, !checking else { return }
        checking = true
        Task {
            let found = await Updates.newer(than: current)
            checking = false
            lastChecked = Date()
            UserDefaults.standard.set(lastChecked, forKey: "updates.lastChecked")
            release = found
        }
    }

    func openRelease() {
        if let release { NSWorkspace.shared.open(release.page) }
    }
}
