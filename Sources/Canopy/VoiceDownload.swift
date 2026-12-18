import CanopyCore
import CryptoKit
import Foundation

/// Fetches the narrator's natural voice: two files, from one fixed version of the published model.
/// Each is checked against its known fingerprint before it is put in place, so a half or changed
/// file is never used. Files already there are kept.
@MainActor
final class VoiceDownload: NSObject, ObservableObject {
    static let shared = VoiceDownload()

    enum State: Equatable { case missing, downloading(Double), checking, ready, failed(String) }
    @Published private(set) var state: State

    struct Item { let path: String, file: String, bytes: Int64, sha256: String }
    /// The voice first and the model last.
    nonisolated static let items = [
        Item(path: "voices/af_heart.safetensors", file: "af_heart.safetensors", bytes: 522_320,
             sha256: "2c1c733b0e6576c810e268d3e440c21dea4e0f0131a3ba4cfc98d7fe6136d094"),
        Item(path: "kokoro-v1_0.safetensors", file: "kokoro-v1_0.safetensors", bytes: 327_115_152,
             sha256: "4e9ecdf03b8b6cf906070390237feda473dc13327cb8d56a43deaa374c02acd8"),
    ]
    nonisolated static let source = URL(string: "https://huggingface.co/mlx-community/Kokoro-82M-bf16/resolve/a71e4d38b236d968966a2002c4c895dbd12b1c3c/")!
    static var totalBytes: Int64 { items.reduce(0) { $0 + $1.bytes } }

    static var sizeText: String { "\(totalBytes / 1_000_000) MB" }

    private let folder: URL
    private let base: URL
    private var work: Task<Void, Never>?

    init(folder: URL = Narrator.kokoroFolder, base: URL = VoiceDownload.source) {
        self.folder = folder
        self.base = base
        state = Self.complete(folder) ? .ready : .missing
    }

    nonisolated static func complete(_ folder: URL) -> Bool { items.allSatisfy { has($0, in: folder) } }

    private nonisolated static func has(_ item: Item, in folder: URL) -> Bool {
        let size = try? FileManager.default.attributesOfItem(atPath: folder.appendingPathComponent(item.file).path)[.size] as? Int64
        return size == item.bytes
    }

    func start() {
        guard work == nil, state != .ready else { return }
        state = .downloading(0)
        work = Task { [weak self] in
            await self?.run()
            self?.work = nil
        }
    }

    func cancel() {
        work?.cancel()
    }

    private func run() async {
        do {
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            var before: Int64 = 0
            for item in Self.items {
                if !Self.has(item, in: folder) { try await fetch(item, after: before) }
                before += item.bytes
            }
            state = .ready
        } catch is CancellationError {
            state = .missing
        } catch let e as URLError where e.code == .cancelled {
            state = .missing
        } catch let e as Problem {
            state = .failed(e.text)
        } catch is URLError {
            state = .failed("The download stopped. Check your internet connection and try again.")
        } catch {
            state = .failed("Couldn't save the voice: \(error.localizedDescription)")
        }
    }

    private struct Problem: Error { let text: String }

    private func fetch(_ item: Item, after before: Int64) async throws {
        let watcher = ProgressWatcher { [weak self] got in
            Task { @MainActor in
                guard let self, case .downloading = self.state else { return }
                self.state = .downloading(min(1, Double(before + got) / Double(Self.totalBytes)))
            }
        }
        let (temp, response) = try await URLSession.shared.download(from: base.appendingPathComponent(item.path), delegate: watcher)
        defer { try? FileManager.default.removeItem(at: temp) }
        guard (response as? HTTPURLResponse)?.statusCode == 200 else { throw Problem(text: "The voice isn't available right now. Try again later.") }
        state = .checking
        guard try await Self.fingerprint(temp) == item.sha256 else { throw Problem(text: "The download was damaged. Try again.") }
        try Task.checkCancellation()
        let target = folder.appendingPathComponent(item.file)
        try? FileManager.default.removeItem(at: target)
        try FileManager.default.moveItem(at: temp, to: target)
        state = .downloading(Double(before + item.bytes) / Double(Self.totalBytes))
    }

    /// Read in pieces, off the main thread: the model is 327 MB.
    nonisolated private static func fingerprint(_ file: URL) async throws -> String {
        try await Task.detached(priority: .userInitiated) {
            let h = try FileHandle(forReadingFrom: file)
            defer { try? h.close() }
            var sha = SHA256()
            while let piece = try h.read(upToCount: 4 << 20), !piece.isEmpty { sha.update(data: piece) }
            return sha.finalize().map { String(format: "%02x", $0) }.joined()
        }.value
    }
}

/// How much of a download has arrived, at most ten times a second.
private final class ProgressWatcher: NSObject, URLSessionTaskDelegate, @unchecked Sendable {
    private let report: @Sendable (Int64) -> Void
    private var watch: NSKeyValueObservation?
    private var last = Date.distantPast
    init(_ report: @escaping @Sendable (Int64) -> Void) { self.report = report }

    func urlSession(_ session: URLSession, didCreateTask task: URLSessionTask) {
        watch = task.observe(\.countOfBytesReceived) { [weak self] t, _ in
            guard let self, Date().timeIntervalSince(self.last) > 0.1 else { return }
            self.last = Date()
            self.report(t.countOfBytesReceived)
        }
    }
}
