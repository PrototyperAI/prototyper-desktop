import Foundation
import Testing
@testable import CanopyModels

@Suite struct ModelCheckTests {
    private func names(_ json: String, _ s: ModelSource) -> [String] { ModelCheck.names(Data(json.utf8), s) }

    @Test func openRouterKeepsModelsThatSeeAndAct() {
        let json = #"""
        {"data":[{"id":"b/sees","architecture":{"input_modalities":["text","image"]},"supported_parameters":["tools"]},
        {"id":"a/blind","architecture":{"input_modalities":["text"]},"supported_parameters":["tools"]},
        {"id":"c/no-tools","architecture":{"input_modalities":["image"]},"supported_parameters":["temperature"]}]}
        """#
        #expect(names(json, .openrouter) == ["b/sees"])
    }

    @Test func openAIDropsSpeechAndImageModels() {
        #expect(names(#"{"data":[{"id":"gpt-9"},{"id":"gpt-9-audio"},{"id":"whisper-1"},{"id":"text-embedding-3"}]}"#, .openai) == ["gpt-9"])
    }

    @Test func rubbishIsNoModels() {
        #expect(names("<html>", .ollama).isEmpty)
        #expect(names("{}", .claude).isEmpty)
    }

    @Test func sourceComesFromTheModelString() {
        #expect(ModelSource(spec: ModelSpec.defaultSpec) == .claude)
        #expect(ModelSource(spec: "ollama:qwen3") == .ollama)
        #expect(ModelSource(spec: "compatible:x@http://localhost") == nil)
        #expect(ModelSource.lmstudio.isLocal && !ModelSource.openai.isLocal)
        #expect(ModelSource.openrouter.keyName == "OPENROUTER_API_KEY")
    }
}
