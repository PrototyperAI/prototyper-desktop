import CanopyCore
import Foundation
import Security

/// The app was called Canopy. Once, at the first launch under the new name, bring everything
/// over: settings (UserDefaults), keys and sign-ins (keychain) and the Application Support
/// folder (jobs, your app notes). The old settings and keychain items are left as they were.
enum Migration {
    static let doneKey = "migratedFromCanopy"

    static func run() {
        let defaults = UserDefaults.standard
        guard !defaults.bool(forKey: doneKey) else { return }
        // Each step once, and the ones that never prompt first: reading the old keychain items can
        // ask the user (they belong to the app under its old name), and must not hold up the rest.
        func step(_ name: String, _ work: () -> Void) {
            let key = "\(doneKey).\(name)"
            guard !defaults.bool(forKey: key) else { return }
            work()
            defaults.set(true, forKey: key)
        }
        step("settings") { settings(defaults) }
        step("folder") { folder() }
        step("keychain") { keychain() }
        defaults.set(true, forKey: doneKey)
    }

    private static func settings(_ defaults: UserDefaults) {
        guard let old = defaults.persistentDomain(forName: Brand.oldBundleID) else { return }
        for (key, value) in old where defaults.object(forKey: key) == nil {
            defaults.set(value, forKey: key)
        }
    }

    private static func keychain() {
        let find: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: Brand.oldKeychainService,
            kSecReturnAttributes as String: true, kSecMatchLimit as String: kSecMatchLimitAll,
        ]
        var out: CFTypeRef?
        guard SecItemCopyMatching(find as CFDictionary, &out) == errSecSuccess, let items = out as? [[String: Any]] else { return }
        for item in items {
            guard let account = item[kSecAttrAccount as String] as? String else { continue }
            let read: [String: Any] = [
                kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: Brand.oldKeychainService,
                kSecAttrAccount as String: account, kSecReturnData as String: true, kSecMatchLimit as String: kSecMatchLimitOne,
            ]
            var data: CFTypeRef?
            guard SecItemCopyMatching(read as CFDictionary, &data) == errSecSuccess, let value = data as? Data else { continue }
            let exists: [String: Any] = [
                kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: Brand.keychainService,
                kSecAttrAccount as String: account,
            ]
            guard SecItemCopyMatching(exists as CFDictionary, nil) != errSecSuccess else { continue }
            var add = exists
            add[kSecValueData as String] = value
            add[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
            SecItemAdd(add as CFDictionary, nil)
        }
    }

    private static func folder() {
        let fm = FileManager.default
        let support = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        let old = support.appendingPathComponent(Brand.oldSupportFolder, isDirectory: true)
        let new = support.appendingPathComponent(Brand.supportFolder, isDirectory: true)
        guard fm.fileExists(atPath: old.path) else { return }
        if !fm.fileExists(atPath: new.path) {
            try? fm.moveItem(at: old, to: new)
            return
        }
        // Both exist (the new one already made something): move what the new one lacks, folder by folder.
        merge(old, into: new)
    }

    private static func merge(_ from: URL, into to: URL) {
        let fm = FileManager.default
        for name in (try? fm.contentsOfDirectory(atPath: from.path)) ?? [] {
            let a = from.appendingPathComponent(name), b = to.appendingPathComponent(name)
            var isDir: ObjCBool = false
            if !fm.fileExists(atPath: b.path) { try? fm.moveItem(at: a, to: b) }
            else if fm.fileExists(atPath: a.path, isDirectory: &isDir), isDir.boolValue { merge(a, into: b) }
        }
    }
}
