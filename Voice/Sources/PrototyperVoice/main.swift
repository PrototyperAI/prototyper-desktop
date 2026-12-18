// prototyper-voice <model folder>
// One JSON object per line on stdin:  {"say": "text", "id": 1}   {"stop": true}
// Writes one per line on stdout:      {"ready": true}  {"started": 1, "seconds": 2.4}  {"done": 1}  {"error": "…"}
// {"prepare": ["…", "…"]} makes lines ahead so they start at once. Lines play in order; stop drops what is queued.
import AVFoundation
import Foundation
import KokoroSwift
import MLX

setvbuf(stdout, nil, _IOLBF, 0)
func emit(_ obj: [String: Any]) {
    if let data = try? JSONSerialization.data(withJSONObject: obj), let s = String(data: data, encoding: .utf8) { print(s) }
}

let folder = URL(fileURLWithPath: CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : ".")
let modelURL = folder.appendingPathComponent("kokoro-v1_0.safetensors")
let voiceName = ProcessInfo.processInfo.environment["VOICE"] ?? "af_heart"
let voiceURL = folder.appendingPathComponent("\(voiceName).safetensors")
guard FileManager.default.fileExists(atPath: modelURL.path), FileManager.default.fileExists(atPath: voiceURL.path) else {
    emit(["error": "model or voice missing in \(folder.path)"]); exit(1)
}

let tts = KokoroTTS(modelPath: modelURL)

// prototyper-voice <folder> --wav out.wav "text": write the sentence to a file and exit (for checking the voice).
if let i = CommandLine.arguments.firstIndex(of: "--wav"), CommandLine.arguments.count > i + 2 {
    let out = URL(fileURLWithPath: CommandLine.arguments[i + 1]), text = CommandLine.arguments[i + 2]
    do {
        guard let v = try loadArrays(url: voiceURL).values.first else { throw NSError(domain: "voice", code: 1) }
        let started = Date()
        let (samples, _) = try tts.generateAudio(voice: v, language: voiceName.hasPrefix("b") ? .enGB : .enUS, text: text)
        let fmt = AVAudioFormat(standardFormatWithSampleRate: Double(KokoroTTS.Constants.samplingRate), channels: 1)!
        let buf = AVAudioPCMBuffer(pcmFormat: fmt, frameCapacity: AVAudioFrameCount(samples.count))!
        buf.frameLength = buf.frameCapacity
        samples.withUnsafeBufferPointer { buf.floatChannelData![0].update(from: $0.baseAddress!, count: samples.count) }
        let file = try AVAudioFile(forWriting: out, settings: fmt.settings)
        try file.write(from: buf)
        file.close()   // writes the length into the header; exit() alone leaves it at zero
        emit(["wrote": out.path, "seconds": Double(samples.count) / Double(KokoroTTS.Constants.samplingRate), "took": Date().timeIntervalSince(started)])
        exit(0)
    } catch { emit(["error": "\(error)"]); exit(1) }
}
let voice: MLXArray
do {
    guard let first = try loadArrays(url: voiceURL).values.first else { throw NSError(domain: "voice", code: 1) }
    voice = first
} catch { emit(["error": "voice file unreadable: \(error)"]); exit(1) }
let language: Language = voiceName.hasPrefix("b") ? .enGB : .enUS

let engine = AVAudioEngine()
let player = AVAudioPlayerNode()
let rate = Double(KokoroTTS.Constants.samplingRate)
let format = AVAudioFormat(standardFormatWithSampleRate: rate, channels: 1)!
engine.attach(player)
engine.connect(player, to: engine.mainMixerNode, format: format)
do { try engine.start() } catch { emit(["error": "audio: \(error)"]); exit(1) }

// Warm up so the first real sentence comes quickly.
_ = try? tts.generateAudio(voice: voice, language: language, text: "Ready.")
emit(["ready": true])

// Sentences are made on one queue (ahead of time when the app sends "prepare") and played in order on another.
let makeQueue = DispatchQueue(label: "voice.make")
let playQueue = DispatchQueue(label: "voice.play")
let cond = NSCondition()
var cache: [String: [Float]] = [:]   // text → samples, made or being made
var making: Set<String> = []
var generation = 0                    // bumped by stop: lines queued before it are dropped

func make(_ text: String) {
    cond.lock()
    if cache[text] != nil || making.contains(text) { cond.unlock(); return }
    making.insert(text)
    cond.unlock()
    makeQueue.async {
        let samples = (try? tts.generateAudio(voice: voice, language: language, text: text).0) ?? []
        cond.lock()
        cache[text] = samples
        making.remove(text)
        if cache.count > 64 { cache.removeAll(); cache[text] = samples }   // keep memory small
        cond.broadcast()
        cond.unlock()
    }
}

func speak(_ text: String, id: Int, gen: Int) {
    make(text)
    playQueue.async {
        cond.lock()
        while cache[text] == nil && gen == generation { cond.wait(until: Date().addingTimeInterval(0.2)) }
        let samples = cache[text] ?? []
        let live = gen == generation
        cond.unlock()
        guard live else { return }
        guard !samples.isEmpty, let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: AVAudioFrameCount(samples.count)) else {
            emit(["done": id]); return
        }
        buffer.frameLength = buffer.frameCapacity
        samples.withUnsafeBufferPointer { src in buffer.floatChannelData![0].update(from: src.baseAddress!, count: samples.count) }
        emit(["started": id, "seconds": Double(samples.count) / rate])
        let finished = DispatchSemaphore(value: 0)
        player.scheduleBuffer(buffer, completionCallbackType: .dataPlayedBack) { _ in finished.signal() }
        if !player.isPlaying { player.play() }
        finished.wait()   // the next line starts after this one is heard
        emit(["done": id])
    }
}

while let line = readLine() {
    guard let data = line.data(using: .utf8), let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else { continue }
    if obj["stop"] as? Bool == true {
        cond.lock(); generation += 1; cond.broadcast(); cond.unlock()
        player.stop()   // fires pending completions, which frees a waiting line
        continue
    }
    if let lines = obj["prepare"] as? [String] {
        for l in lines where !l.trimmingCharacters(in: .whitespaces).isEmpty { make(l) }
        continue
    }
    if let text = obj["say"] as? String, !text.trimmingCharacters(in: .whitespaces).isEmpty {
        cond.lock(); let gen = generation; cond.unlock()
        speak(text, id: obj["id"] as? Int ?? 0, gen: gen)
    }
}
