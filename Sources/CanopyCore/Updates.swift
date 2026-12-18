import Foundation

/// "A new version is out": asks GitHub for the repository's latest release and compares it with this version.
/// The request carries nothing about the person or their Mac beyond what any web request does (an address and a
/// User-Agent naming the app). It downloads and installs nothing; the person follows the link if they want it.
public enum Updates {
    /// A published release.
    public struct Release: Equatable, Sendable {
        public let version: String
        /// The release's page, where the download is.
        public let page: URL
        public init(version: String, page: URL) { self.version = version; self.page = page }
    }

    /// GitHub's answer for the newest release that is neither a draft nor a pre-release.
    public static var latestURL: URL { URL(string: "https://api.github.com/repos/\(Brand.repository)/releases/latest")! }

    /// "v0.2.0" or "0.2" → [0, 2, 0]. Anything after a "-" or "+" (a pre-release or build tag) is ignored.
    static func numbers(_ version: String) -> [Int]? {
        var v = version.trimmingCharacters(in: .whitespaces)
        if v.hasPrefix("v") || v.hasPrefix("V") { v.removeFirst() }
        if let cut = v.firstIndex(where: { $0 == "-" || $0 == "+" }) { v = String(v[..<cut]) }
        let parts = v.split(separator: ".", omittingEmptySubsequences: false).map { Int($0) }
        guard !parts.isEmpty, parts.allSatisfy({ $0 != nil }) else { return nil }
        return parts.map { $0! }
    }

    /// True when `candidate` is a later version than `current`. Versions it can't read are never newer.
    public static func isNewer(_ candidate: String, than current: String) -> Bool {
        guard let a = numbers(candidate), let b = numbers(current) else { return false }
        for i in 0..<max(a.count, b.count) {
            let x = i < a.count ? a[i] : 0, y = i < b.count ? b[i] : 0
            if x != y { return x > y }
        }
        return false
    }

    /// Reads GitHub's release JSON: tag_name and html_url, skipping drafts and pre-releases.
    public static func parse(_ data: Data) -> Release? {
        guard let o = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let tag = o["tag_name"] as? String, numbers(tag) != nil,
              let page = (o["html_url"] as? String).flatMap(URL.init(string:)), page.scheme == "https",
              (o["draft"] as? Bool) != true, (o["prerelease"] as? Bool) != true
        else { return nil }
        return Release(version: tag.hasPrefix("v") ? String(tag.dropFirst()) : tag, page: page)
    }

    /// The latest release, if it is newer than `current`; nil when it isn't, or GitHub can't be reached.
    public static func newer(than current: String, session: URLSession = .shared) async -> Release? {
        var request = URLRequest(url: latestURL, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 15)
        request.setValue("application/vnd.github+json", forHTTPHeaderField: "Accept")
        request.setValue("\(Brand.name.replacingOccurrences(of: " ", with: "-"))/\(current)", forHTTPHeaderField: "User-Agent")
        guard let (data, response) = try? await session.data(for: request),
              (response as? HTTPURLResponse)?.statusCode == 200,
              let release = parse(data), isNewer(release.version, than: current)
        else { return nil }
        return release
    }
}
