import AVFoundation
import Speech

/// Push to talk: hold ⌃Space and speak. Speech is turned into text on this Mac
/// (Apple's on-device recognizer), so nothing is sent anywhere and no key is needed.
/// The microphone is open only while the key is held.
@MainActor
final class Voice {
    enum Failure: Error, CustomStringConvertible {
        case microphoneDenied, speechDenied, unavailable(String)
        var description: String {
            switch self {
            case .microphoneDenied: return "Prototyper Desktop needs Microphone access to listen. Turn it on in Settings."
            case .speechDenied: return "Prototyper Desktop needs Speech Recognition access to listen. Turn it on in Settings."
            case .unavailable(let why): return why
            }
        }
    }

    /// The words so far, while listening.
    var onPartial: ((String) -> Void)?
    private(set) var isListening = false

    private let engine = AVAudioEngine()
    private var request: SFSpeechAudioBufferRecognitionRequest?
    private var recognition: SFSpeechRecognitionTask?
    private var transcript = ""
    private var finished: CheckedContinuation<String, Never>?

    /// "" follows the system language.
    var localeID = ""

    // MARK: permissions

    static var microphoneOK: Bool { AVCaptureDevice.authorizationStatus(for: .audio) == .authorized }
    static var speechOK: Bool { SFSpeechRecognizer.authorizationStatus() == .authorized }

    static func requestPermissions() async -> Failure? {
        switch AVCaptureDevice.authorizationStatus(for: .audio) {
        case .authorized: break
        case .notDetermined: if !(await AVCaptureDevice.requestAccess(for: .audio)) { return .microphoneDenied }
        default: return .microphoneDenied
        }
        switch SFSpeechRecognizer.authorizationStatus() {
        case .authorized: return nil
        case .notDetermined:
            let status = await withCheckedContinuation { c in SFSpeechRecognizer.requestAuthorization { c.resume(returning: $0) } }
            return status == .authorized ? nil : .speechDenied
        default: return .speechDenied
        }
    }

    /// Languages the recognizer can do on this Mac, for Settings.
    static var languages: [(id: String, name: String)] {
        SFSpeechRecognizer.supportedLocales()
            .filter { SFSpeechRecognizer(locale: $0)?.supportsOnDeviceRecognition == true }
            .map { ($0.identifier, Locale.current.localizedString(forIdentifier: $0.identifier) ?? $0.identifier) }
            .sorted { $0.name < $1.name }
    }

    /// The recognizer language for a setting. "" (system) or a region the recognizer has no model for
    /// (en-NL, say) becomes the closest supported one: same language, on-device first, then US English.
    static func resolve(_ id: String) -> Locale {
        let wanted = id.isEmpty ? Locale.current : Locale(identifier: id)
        let supported = SFSpeechRecognizer.supportedLocales()
        let ident = { (l: Locale) in l.identifier.replacingOccurrences(of: "_", with: "-") }
        if supported.contains(where: { ident($0) == ident(wanted) }) { return wanted }
        let lang = wanted.language.languageCode?.identifier
        let sameLanguage = supported.filter { $0.language.languageCode?.identifier == lang }
            .sorted { a, b in
                let ao = SFSpeechRecognizer(locale: a)?.supportsOnDeviceRecognition == true
                let bo = SFSpeechRecognizer(locale: b)?.supportsOnDeviceRecognition == true
                if ao != bo { return ao }
                return ident(a) == "en-US" || (ident(b) != "en-US" && ident(a) < ident(b))
            }
        return sameLanguage.first ?? Locale(identifier: "en-US")
    }

    // MARK: listening

    func start() throws {
        guard !isListening else { return }
        let locale = Self.resolve(localeID)
        guard let recognizer = SFSpeechRecognizer(locale: locale), recognizer.isAvailable else {
            throw Failure.unavailable("Speech recognition isn't available for \(locale.identifier) on this Mac.")
        }
        let request = SFSpeechAudioBufferRecognitionRequest()
        request.shouldReportPartialResults = true
        request.taskHint = .dictation
        request.addsPunctuation = true
        if recognizer.supportsOnDeviceRecognition { request.requiresOnDeviceRecognition = true }
        self.request = request
        transcript = ""

        let input = engine.inputNode
        let format = input.outputFormat(forBus: 0)
        guard format.sampleRate > 0, format.channelCount > 0 else { throw Failure.unavailable("No microphone found.") }
        input.removeTap(onBus: 0)
        input.installTap(onBus: 0, bufferSize: 1024, format: format) { buffer, _ in request.append(buffer) }
        engine.prepare()
        do { try engine.start() } catch {
            input.removeTap(onBus: 0)
            throw Failure.unavailable("Couldn't start the microphone: \(error.localizedDescription)")
        }
        isListening = true

        recognition = recognizer.recognitionTask(with: request) { [weak self] result, error in
            let text = result?.bestTranscription.formattedString
            let done = result?.isFinal == true || error != nil
            Task { @MainActor in
                guard let self else { return }
                if let text { self.transcript = text; if self.isListening { self.onPartial?(text) } }
                if done { self.complete() }
            }
        }
    }

    /// Stops listening and returns everything heard (waits briefly for the last words).
    func stop() async -> String {
        guard isListening else { return transcript }
        isListening = false
        engine.stop()
        engine.inputNode.removeTap(onBus: 0)
        request?.endAudio()
        return await withCheckedContinuation { c in
            finished = c
            // The recognizer normally finishes within a few hundred ms; don't wait forever.
            Task { @MainActor [weak self] in
                try? await Task.sleep(for: .seconds(2))
                self?.complete()
            }
        }
    }

    /// Stops and throws the words away (Esc, or the key was only tapped).
    func cancel() {
        guard isListening else { return }
        isListening = false
        engine.stop()
        engine.inputNode.removeTap(onBus: 0)
        recognition?.cancel()
        complete()
    }

    private func complete() {
        recognition = nil
        request = nil
        if let c = finished { finished = nil; c.resume(returning: transcript.trimmingCharacters(in: .whitespacesAndNewlines)) }
    }
}
