import Testing
@testable import CanopyCore

@Test(arguments: [
    ("Press ⌘C to copy.", "Press Command C to copy."),
    ("Press ⌘⇧4 for a screenshot.", "Press Command Shift 4 for a screenshot."),
    ("Go to File → Export → PDF.", "Go to File, then Export, then PDF."),
    ("Open https://www.prototyper.co/desktop now.", "Open prototyper dot co now."),
    ("See prototyper.co for more.", "See prototyper dot co for more."),
    ("The SUM of B2:B5 is €1,240.", "The SUM of B2 to B5 is €1,240."),
    ("**Bold** and `code` in a line.", "Bold and code in a line."),
    ("Read [the guide](https://x.com/a) first.", "Read the guide first."),
    ("Done ✅", "Done"),
    ("All set 👍🏽!", "All set!"),
    ("Salt & pepper", "Salt and pepper"),
    ("A 1920×1080 picture", "A 1920 by 1080 picture"),
    ("- First item", "First item"),
    ("Click Sign Up, then type 42.", "Click Sign Up, then type 42."),
    ("Version 0.1.0 is out.", "Version 0.1.0 is out."),
    ("Esc Esc stops me.", "Esc Esc stops me."),
])
func speechTextSaysSymbolsAsWords(_ input: String, _ spoken: String) {
    #expect(SpeechText.clean(input) == spoken)
}
