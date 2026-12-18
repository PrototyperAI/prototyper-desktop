import AppKit
import CanopyAX
import CanopyCore
import CanopyModels
import Foundation

/// What the agent needs from the companion on screen.
@MainActor
/// Clicking with the user's real pointer when an app ignores a background click.
public enum RealClicks: String, Sendable, CaseIterable {
    case ask, always, never
    public var title: String { ["ask": "Ask first", "always": "Always", "never": "Never"][rawValue]! }
}

public protocol CompanionDriver: AnyObject {
    func setPhase(_ phase: CompanionPhase, glyph: ToolGlyph?)
    /// Fly to a point in global screen coordinates (top-left origin) and wait until
    /// it arrives; nil sends it back to the pointer.
    func fly(to point: CGPoint?) async
    /// A short line in the speech bubble.
    func say(_ text: String)
    /// Ask the user, holding still at the current spot. Returns the chosen option's
    /// index, or nil when dismissed.
    func ask(_ question: String, options: [String]) async -> Int?
    /// Announce a step and run it after `seconds` unless the user cancels. True to go ahead.
    func countdown(_ summary: String, seconds: Double) async -> Bool
    /// Outline what is about to be touched (global, top-left origin); nil clears it.
    func highlight(_ rect: CGRect?)
    /// A ripple where a click landed.
    func ripple(at point: CGPoint)
    /// Run a drawing program over the app's window (its latest snapshot gives the
    /// canvas). Returns the engine's report as JSON, or nil when drawing isn't installed.
    func draw(code: String, on snapshot: AppSnapshot) async -> String?
    /// The first part of a drawing program that is still being written: plays what is complete.
    /// `draw` with the whole program goes on from there.
    func draftDrawing(code: String, on snapshot: AppSnapshot) async
    /// The program being drafted will not be finished: take its drawing away. Does nothing otherwise.
    func dropDraft()
    func clearDrawing()
    /// Show the task's steps on the sticky note; nil takes it away.
    func showPlan(_ plan: TaskPlan?)
}

public extension CompanionDriver {
    func showPlan(_ plan: TaskPlan?) {}
    func draftDrawing(code: String, on snapshot: AppSnapshot) async {}
    func dropDraft() {}
}

/// Runs Canopy's tools: reads apps, gates and performs actions, and moves the
/// companion. Every engine goes through here (the built-in loop, Claude Code, and
/// any agent connected over MCP), so the safety rules hold whoever is asking.
@MainActor
public final class ToolExecutor {
    let gate: SafetyGate
    public private(set) var approvals: AppApprovals
    weak var driver: CompanionDriver?
    /// Called whenever a stored app approval changes, so the app can persist it.
    public var onApprovalsChanged: ((AppApprovals) -> Void)?

    /// Swappable between tasks (Settings → App notes).
    public var notes: AppNotes
    /// When a background click changes nothing: click again with the real pointer (Settings → Real clicks).
    public var realClicks: RealClicks = .ask
    /// Connected MCP servers (Prototyper, …), for the built-in engine.
    public var hub: ConnectionHub?

    /// The folder of the job under way, if any: file writes inside it need no asking.
    public var jobFolder: URL?
    /// The user said "Allow for this job" to commands.
    private var commandsOKForJob = false
    /// What the user pointed at with this request; marked in every look at those apps.
    public var picks: [Pick] = []
    /// The steps on the sticky note, while a task has one.
    public private(set) var plan: TaskPlan?
    /// The user said "For this task" to clicking with their pointer.
    private var pointerOKForTask = false
    /// When the user last clicked, typed or scrolled in the app the task is working in, and when each app was last read.
    private var userActedAt: [pid_t: Date] = [:]
    /// Goes up when a task ends, so a step still waiting for the user knows its task is over.
    private var taskNumber = 0
    private var readAt: [pid_t: Date] = [:]
    /// How long the user must be still before the task goes on, and how long it waits for that.
    static let quietSeconds = 1.5
    static let patience: TimeInterval = 120

    /// The take-over watch saw the user use the app the task is working in.
    public func userActed(in pid: pid_t, at: Date = Date()) { userActedAt[pid] = at }

    /// The user scrolled or clicked in an app, task or not. A first look read before that (while they were asking)
    /// no longer shows where things are, so it is read again.
    public func userTouched(_ pid: pid_t, at: Date = Date()) { touchedAt[pid] = at }
    private var touchedAt: [pid_t: Date] = [:]

    /// True when what the model last saw of this app may no longer hold, because the user used it since.
    func userChanged(_ pid: pid_t) -> Bool {
        guard let acted = userActedAt[pid] else { return false }
        return acted > (readAt[pid] ?? .distantPast)
    }

    /// The user is using the app themselves: wait until they are done, then show the model what it looks like
    /// now instead of doing the step it had planned. nil when the step can go ahead.
    private func giveWay(_ app: RunningApp) async -> [ContentPart]? {
        guard userChanged(app.pid) else { return nil }
        heldBack = true
        driver?.highlight(nil)
        driver?.setPhase(.waiting("Waiting while you use \(app.name)"), glyph: .eye)
        let since = Date(), task = taskNumber
        while Date().timeIntervalSince(userActedAt[app.pid] ?? .distantPast) < Self.quietSeconds {
            guard task == taskNumber, !Task.isCancelled else { return [.text("Not done: the task was stopped.")] }
            if Date().timeIntervalSince(since) > Self.patience {
                return [.text("Not done: the user is busy in \(app.name). Finish with done and say what is left to do.")]
            }
            try? await Task.sleep(for: .milliseconds(150))
        }
        guard task == taskNumber, !Task.isCancelled else { return [.text("Not done: the task was stopped.")] }
        fresh.remove(app.pid)
        let note = "Not done yet: the user just used \(app.name) themselves, so this step was held back. Check what they changed, keep it, and go on from there."
        guard let state = try? await readState(app) else { return [.text(note + " Call get_app_state first.")] }
        return [.text(note + " It now looks like this:")] + state
    }

    /// The app the current task is working in, and when Canopy last sent it input:
    /// the take-over watch ignores input in that app for a moment after Canopy's own.
    public private(set) var activePID: pid_t?
    public private(set) var lastActedAt = Date.distantPast
    /// Why the app stopped the current task (the take-over watch, a shake, Esc Esc), for the job's report.
    public var stopReason: String?

    /// Where this task's time goes (Settings shows nothing; the job's report does).
    public let clock = StepClock()

    /// Apps whose notes were already handed over in this task.
    private var noted: Set<pid_t> = []

    private var trees: [pid_t: AXTree] = [:]
    /// The front app as it was read while the user was still typing (lookAhead).
    private var ahead: (pid: pid_t, tree: AXTree, at: Date)?
    private var aheadTask: Task<Void, Never>?
    /// How old a look-ahead may be and still stand in for the first look.
    static let aheadLimit: TimeInterval = 10
    /// Apps whose state was read since their last action.
    private var fresh: Set<pid_t> = []

    public init(gate: SafetyGate = SafetyGate(), approvals: AppApprovals = AppApprovals(), notes: AppNotes = .standard(),
                driver: CompanionDriver) {
        self.gate = gate
        self.notes = notes
        self.approvals = approvals
        self.driver = driver
    }

    /// A draw call that is still being written. Only over an app the task has already looked at (so the
    /// user has allowed it); the call itself still comes, and goes through the same checks as always.
    public func draftDraw(app appName: String, code: String) async {
        guard let app = try? Apps.resolve(appName), let tree = trees[app.pid], tree.snapshot.screenshotWidth > 0 else { return }
        await driver?.draftDrawing(code: code, on: tree.snapshot)
    }
    public func dropDraft() { driver?.dropDraft() }

    /// Forget per-task state: once-approvals and read trees.
    public func endTask() {
        approvals.endTask()
        trees.removeAll()
        fresh.removeAll()
        noted.removeAll()
        pointerOKForTask = false
        commandsOKForJob = false
        plan = nil
        picks = []
        activePID = nil
        readAt.removeAll()
        userActedAt.removeAll()
        taskNumber += 1
    }

    /// Read the front app now, in the background, while the user types the request: the agent's
    /// first look at it is then ready at once. Kept only in memory, and used only after the app
    /// is approved; also wakes up the app's accessibility tree and the screenshot service.
    public func lookAhead() {
        guard Permissions.accessibility(), let front = NSWorkspace.shared.frontmostApplication,
              front.processIdentifier != ProcessInfo.processInfo.processIdentifier,
              let app = Apps.running().first(where: { $0.pid == front.processIdentifier }),
              !gate.isBlocked(appName: app.name, bundleID: app.bundleID) else { return }
        aheadTask?.cancel()
        aheadTask = Task { @MainActor [weak self] in
            let at = Date()
            guard var tree = try? await AXSnapshotter.snapshotInBackground(app: app), !Task.isCancelled else { return }
            if let shot = try? await WindowCapture.capture(pid: app.pid, near: tree.snapshot.windowFrame) {
                tree = AXSnapshotter.withScreenshot(tree, shot)
            }
            guard let self, !Task.isCancelled else { return }
            self.ahead = (app.pid, tree, at)
        }
    }

    /// The app the user is in as it is now, to go along with their request. Empty unless they already
    /// allowed that app: a request alone never sends a window they haven't agreed to.
    func opening() async -> [ContentPart] {
        guard Permissions.accessibility(), let app = try? Apps.resolve(Apps.userFrontName),
              !gate.isBlocked(appName: app.name, bundleID: app.bundleID), mayShow(app.bundleID ?? app.name) else { return [] }
        return await clock.time("opening") {
            guard let state = try? await readState(app) else { return [] }
            return [.text("\(app.name) is in front and looks like this:")] + state
        }
    }

    func mayShow(_ key: String) -> Bool { approvals.status(for: key) == .always }

    /// The look-ahead for this app, if it is recent and nothing was done since. Used once.
    private func takeAhead(_ app: RunningApp) -> (tree: AXTree, at: Date)? {
        defer { ahead = nil }
        guard let a = ahead, a.pid == app.pid, Date().timeIntervalSince(a.at) < Self.aheadLimit, lastActedAt < a.at,
              (touchedAt[app.pid] ?? .distantPast) < a.at else { return nil }
        return (a.tree, a.at)
    }

    /// Replace stored approvals (after the user reset them in Settings).
    public func reloadApprovals(_ a: AppApprovals) { approvals = a }

    /// Run one tool. The second value is the summary when the tool was `done`.
    public func call(name: String, arguments: JSONValue, id: String) async -> (ToolResult, String?) {
        let t = Date()
        defer { if name != "permission_check" { clock.add("tools", Date().timeIntervalSince(t)) } }
        return await callTimed(name: name, arguments: arguments, id: id)
    }

    private func callTimed(name: String, arguments: JSONValue, id: String) async -> (ToolResult, String?) {
        func ok(_ parts: [ContentPart]) -> (ToolResult, String?) { (ToolResult(callID: id, parts: parts), nil) }
        func fail(_ message: String) -> (ToolResult, String?) {
            (ToolResult(callID: id, parts: [.text(message)], isError: true), nil)
        }

        if name == "permission_check" { return ok([.text(await permission(arguments))]) }
        if let hub, let (server, tool) = hub.split(name) {
            driver?.setPhase(.working("Using \(server.capitalized)"), glyph: .sparkle)
            do {
                let result = try await clock.time("connected") { try await hub.callTool(server: server, tool: tool, arguments: arguments) }
                var parts: [ContentPart] = []
                if case .array(let content)? = result["content"] {
                    for c in content {
                        if let t = c["text"]?.string { parts.append(.text(Untrusted.wrap(t, source: server))) }
                        else if c["type"]?.string == "image", let d = c["data"]?.string.flatMap({ Data(base64Encoded: $0) }) { parts.append(.imagePNG(d)) }
                    }
                }
                if parts.isEmpty, let s = result["structuredContent"] { parts.append(.text(Untrusted.wrap((try? JSONEncoder().encode(s)).map { String(decoding: $0, as: UTF8.self) } ?? "", source: server))) }
                if parts.isEmpty { parts.append(.text("Done.")) }
                return (ToolResult(callID: id, parts: parts, isError: result["isError"] == .bool(true)), nil)
            } catch {
                return fail("\(server): \(error)")
            }
        }

        if name == "steps" { return await runSteps(arguments, id: id) }

        let action: Action
        do { action = try Action.parse(tool: name, arguments: arguments) }
        catch { return fail(String(describing: error)) }
        let glyph = ToolGlyph.forTool(name)

        switch action {
        case .listApps:
            driver?.setPhase(.working("Looking around"), glyph: glyph)
            return ok([.text(Apps.describe(Apps.running()))])

        case .say(let text):
            driver?.say(text)
            return ok([.text("Shown.")])

        case .plan(let steps, let done):
            guard let steps = steps ?? plan?.steps else {
                return fail("There is no plan yet: call plan with steps first.")
            }
            let next = TaskPlan(steps: steps, done: Set(done.map { $0 - 1 }))
            plan = next
            driver?.showPlan(next)
            return ok([.text("On the sticky note: \(next.summary).")])

        case .draw(let appName, let code):
            do {
                let app = try Apps.resolve(appName)
                if code.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                    driver?.clearDrawing()
                    return ok([.text("Cleared the drawing.")])
                }
                guard let tree = trees[app.pid], tree.snapshot.screenshotWidth > 0 else {
                    return fail("Call get_app_state for \(app.name) first: drawing uses its screenshot's pixels.")
                }
                driver?.setPhase(.working("Drawing"), glyph: glyph)
                guard let json = await driver?.draw(code: code, on: tree.snapshot) else {
                    return fail("Drawing isn't installed on this Mac. Describe the place in words instead.")
                }
                return ok([.text(Self.describeDrawing(json))])
            } catch {
                return fail(String(describing: error))
            }

        case .saveAppNote(let appName, let note):
            let name = (try? Apps.resolve(appName).name) ?? appName
            do {
                let line = try notes.save(appName: name, note: note)
                driver?.say("Noted for next time in \(name).")
                return ok([.text("Saved for \(name): \(line)")])
            } catch {
                return fail(String(describing: error))
            }

        case .done(let summary):
            return (ToolResult(callID: id, parts: [.text("Finished.")]), summary)

        case .getAppState(let appName):
            do {
                let app = try Apps.resolve(appName)
                if gate.isBlocked(appName: app.name, bundleID: app.bundleID) {
                    return fail("Prototyper Desktop does not use \(app.name). Tell the user to do this part themselves.")
                }
                guard await approve(app) else {
                    return fail("The user did not allow Prototyper Desktop to use \(app.name). Stop, or ask them what to do instead.")
                }
                guard Permissions.accessibility() else {
                    return fail("Prototyper Desktop has no Accessibility permission yet. Ask the user to turn it on in Prototyper Desktop's settings.")
                }
                driver?.setPhase(.working("Looking at \(app.name)"), glyph: glyph)
                let full: Bool = { if case .bool(let b)? = arguments["full"] { return b }; return arguments["full"]?.string == "true" }()
                return ok(try await readState(app, full: full))
            } catch {
                return fail(String(describing: error))
            }

        case .menu(let appName, let path):
            do {
                let app = try Apps.resolve(appName)
                if gate.isBlocked(appName: app.name, bundleID: app.bundleID) {
                    return fail("Prototyper Desktop does not use \(app.name). Tell the user to do this part themselves.")
                }
                guard await approve(app) else {
                    return fail("The user did not allow Prototyper Desktop to use \(app.name). Stop, or ask them what to do instead.")
                }
                let items = Menus.list(pid: app.pid)
                guard let path else {
                    driver?.setPhase(.working("Reading \(app.name)'s menus"), glyph: .eye)
                    return ok([.text(Menus.describe(items, appName: app.name))])
                }
                let sub = Menus.under(path, in: items)
                if !sub.isEmpty {
                    driver?.setPhase(.working("Reading \(app.name)'s menus"), glyph: .eye)
                    return ok([.text(Menus.describe(sub, appName: app.name,
                                                    title: "\(path) in \(app.name) (run one with menu and its full path):", fold: 1000))])
                }
                let item = try Menus.find(path, in: items)
                let shown = item.path.joined(separator: " › ")
                driver?.setPhase(.working(shown), glyph: glyph)
                switch gate.assess(.menu(app: appName, path: shown), snapshot: trees[app.pid]?.snapshot) {
                case .deny(let why): return fail("Not done: \(why)")
                case .confirm(let q):
                    driver?.setPhase(.waiting(q), glyph: .alert)
                    guard await driver?.ask(q, options: ["Do it", "Skip"]) == 0 else {
                        return fail("The user said no to this step (\(q)). Do not retry it; ask or finish.")
                    }
                case .countdown(let s):
                    guard await driver?.countdown(s, seconds: Self.countdownSeconds) ?? false else {
                        return fail("The user cancelled this step (\(s)). Do not retry it; ask or finish.")
                    }
                case .allow: break
                }
                if let instead = await giveWay(app) { return ok(instead) }
                activePID = app.pid
                lastActedAt = Date()
                driver?.clearDrawing()
                // A command can be disabled only because the window isn't focused (Mail with a
                // selection made in the background): focus it and look once more.
                if !item.enabled, Apps.bringForward(pid: app.pid) {
                    await Apps.waitFront(pid: app.pid)
                    lastActedAt = Date()
                }
                let note = try Menus.press(pid: app.pid, path: item.path)
                lastActedAt = Date()
                fresh.remove(app.pid)
                let settled = await settle(app)
                do {
                    return ok([.text("\(note)\(settled) The app now looks like this:")] + (try await readState(app)))
                } catch {
                    return ok([.text("\(note) Call get_app_state to see the result (\(error)).")])
                }
            } catch {
                return fail(String(describing: error))
            }

        default:
            guard let appName = action.app else { return fail("This action needs an app.") }
            do {
                let app = try Apps.resolve(appName)
                guard let tree = trees[app.pid], fresh.contains(app.pid) else {
                    return fail("Call get_app_state for \(app.name) first: the screen may have changed since you last looked.")
                }

                let target = AXPerformer.target(of: action, in: tree)
                driver?.setPhase(.working(caption(for: action, in: tree)), glyph: glyph)
                await driver?.fly(to: target)
                // Show what is about to be touched before anything happens to it.
                driver?.highlight(Self.targetRect(of: action, in: tree, point: target))
                defer { driver?.highlight(nil) }

                switch gate.assess(action, snapshot: tree.snapshot) {
                case .deny(let why):
                    return fail("Not done: \(why)")
                case .confirm(let question):
                    driver?.setPhase(.waiting(question), glyph: .alert)
                    let answer = await driver?.ask(question, options: ["Do it", "Skip"])
                    guard answer == 0 else {
                        return fail("The user said no to this step (\(question)). Do not retry it; ask or finish.")
                    }
                    driver?.setPhase(.working(caption(for: action, in: tree)), glyph: glyph)
                case .countdown(let summary):
                    let go = await driver?.countdown(summary, seconds: Self.countdownSeconds) ?? false
                    guard go else {
                        return fail("The user cancelled this step (\(summary)). Do not retry it; ask or finish.")
                    }
                    driver?.setPhase(.working(caption(for: action, in: tree)), glyph: glyph)
                case .allow:
                    break
                }

                if let instead = await giveWay(app) { return ok(instead) }
                activePID = app.pid
                lastActedAt = Date()
                driver?.clearDrawing()  // the screen is about to change under it
                if Self.needsFront(action), Apps.bringForward(pid: app.pid) {
                    await Apps.waitFront(pid: app.pid)  // let it come forward before keys land
                    lastActedAt = Date()
                }
                let actStart = Date()
                var note = try AXPerformer.perform(action, tree: tree)
                clock.add("act", Date().timeIntervalSince(actStart))
                let posted = AXPerformer.lastPostedClick
                lastActedAt = Date()
                if case .click = action, let target { driver?.ripple(at: target) }
                fresh.remove(app.pid)
                note += await settle(app)  // until the app stops changing, not a fixed pause
                // Send the screen as it is now with the result, so the
                // model doesn't spend a whole turn asking for it.
                do {
                    var state = try await readState(app)
                    // A quick app may simply not have reacted yet: give it one more, longer, wait.
                    if posted != nil, let after = trees[app.pid], Self.unchanged(tree.snapshot, after.snapshot) {
                        _ = await settle(app, quiet: 0.3, max: 0.8)
                        state = try await readState(app)
                    }
                    // Some apps ignore a background click (Mail's list and tabs): nothing changed.
                    // Then, if allowed, click once more with the real pointer and put it back.
                    if let posted, let after = trees[app.pid], Self.unchanged(tree.snapshot, after.snapshot) {
                        if let real = await clickWithPointer(posted, app: app) {
                            note += " " + real
                            fresh.remove(app.pid)
                            note += await settle(app)
                            state = try await readState(app)
                        } else {
                            nothingChanged = true
                            note += " Nothing seems to have changed: the app may have ignored it. Try the element number, a shortcut or the menu."
                        }
                    }
                    return ok([.text("\(note) The app now looks like this:")] + state)
                } catch {
                    return ok([.text("\(note) Call get_app_state to see the result (\(error)).")])
                }
            } catch {
                return fail(String(describing: error))
            }
        }
    }

    static let countdownSeconds: Double = 5

    /// Set while a group of steps runs, and what its last step ran into.
    private var inGroup = false
    private var heldBack = false
    private var nothingChanged = false

    /// Several steps in one call. Each goes through callTimed, with every check it has on its own;
    /// Batch.hold decides whether the group may go on to the next.
    private func runSteps(_ arguments: JSONValue, id: String) async -> (ToolResult, String?) {
        func answer(_ parts: [ContentPart], failed: Bool = false) -> (ToolResult, String?) {
            (ToolResult(callID: id, parts: parts, isError: failed), nil)
        }
        guard !inGroup else { return answer([.text("A group of steps is already running.")], failed: true) }
        let steps: [Batch.Step], app: RunningApp
        do {
            steps = try Batch.parse(arguments)
            app = try Apps.resolve(arguments["app"]?.string ?? "")
        } catch { return answer([.text(String(describing: error))], failed: true) }
        guard let seen = trees[app.pid]?.snapshot, fresh.contains(app.pid) else {
            return answer([.text("Call get_app_state for \(app.name) first: the screen may have changed since you last looked.")], failed: true)
        }
        let task = taskNumber, stoppedBefore = stopReason
        inGroup = true
        defer { inGroup = false }
        var lines: [String] = [], why: String?, finished = 0
        for (i, step) in steps.enumerated() {
            guard task == taskNumber, stopReason == stoppedBefore, !Task.isCancelled else { return answer([.text("The task was stopped.")], failed: true) }
            guard let now = trees[app.pid]?.snapshot, fresh.contains(app.pid) else { why = "\(app.name) couldn't be read"; break }
            if let hold = Batch.hold(step.action, isFirst: i == 0, seen: seen, now: now, gate: gate) { why = hold; break }
            heldBack = false
            nothingChanged = false
            let (result, _) = await callTimed(name: step.tool, arguments: step.arguments, id: id)
            let text = result.parts.compactMap { if case .text(let t) = $0 { return t }; return nil }.joined(separator: " ")
            if heldBack { why = "the user was using \(app.name) themselves. Check what they changed, keep it, and go on from there"; break }
            if result.isError { why = text; break }
            finished += 1
            lines.append("\(i + 1). \(text.replacingOccurrences(of: " The app now looks like this:", with: ""))")
            if nothingChanged, i < steps.count - 1 { why = "step \(i + 1) changed nothing"; break }
        }
        guard task == taskNumber else { return answer([.text("The task was stopped.")], failed: true) }
        clock.add("grouped", 0)
        var head = finished == steps.count ? "All \(finished) steps done." : "Stopped after \(finished) of \(steps.count) steps, before step \(finished + 1): \(why ?? "unknown"). The rest was not done."
        if !lines.isEmpty { head += "\n" + lines.joined(separator: "\n") }
        guard fresh.contains(app.pid) else { return answer([.text(head + "\nCall get_app_state to see the result.")]) }
        return answer([.text(head + "\nThe app now looks like this:")] + report(app, since: seen, note: nil))
    }

    /// Claude Code asks before one of its own tools runs (a command, a file write): allow what
    /// stays safe, ask the user about the rest. Answers in the form Claude Code expects.
    private func permission(_ arguments: JSONValue) async -> String {
        let tool = arguments["tool_name"]?.string ?? ""
        let input = arguments["input"] ?? .object([:])
        func answer(_ allow: Bool, _ message: String = "") -> String {
            let v: JSONValue = allow ? .object(["behavior": .string("allow"), "updatedInput": input])
                                     : .object(["behavior": .string("deny"), "message": .string(message)])
            return (try? JSONEncoder().encode(v)).map { String(decoding: $0, as: UTF8.self) } ?? "{}"
        }
        switch CommandCheck.check(tool: tool, input: input, jobFolder: jobFolder) {
        case .allow:
            return answer(true)
        case .deny(let why):
            return answer(false, why)
        case .ask(let question):
            if tool == "Bash" && commandsOKForJob { return answer(true) }
            driver?.setPhase(.waiting(question.components(separatedBy: "\n").first ?? question), glyph: .alert)
            let options = tool == "Bash" ? ["Run", "Allow for this job", "Skip"] : ["Allow", "Skip"]
            let choice = await driver?.ask(question, options: options)
            driver?.setPhase(.thinking, glyph: nil)
            switch (tool, choice) {
            case ("Bash", 1): commandsOKForJob = true; return answer(true)
            case (_, 0): return answer(true)
            default: return answer(false, "The user said no to this. Don't try it another way; do without it or ask them.")
            }
        }
    }

    /// The element list and the picture are the same before and after: the click did nothing.
    /// Wait for the app to stop changing (Settle). Returns a note for the model when it hadn't.
    private func settle(_ app: RunningApp, quiet: Double = 0.15, max: Double = 1.5) async -> String {
        let r = await Settle.wait(pid: app.pid, quiet: quiet, max: max)
        clock.add("settle", r.seconds)
        return r.stillChanging ? " (\(app.name) was still changing when this was read: if it looks unfinished, look again.)" : ""
    }

    static func unchanged(_ a: AppSnapshot, _ b: AppSnapshot) -> Bool {
        guard a.render() == b.render(), let x = a.screenshotPNG, let y = b.screenshotPNG,
              let share = ScreenChange.share(x, y) else { return false }
        return share < 0.01
    }

    /// One click with the real pointer, after asking (unless Settings says always). Returns a note for
    /// the model, or nil when not done (never allowed, the user said skip, or the window isn't on top).
    private func clickWithPointer(_ c: AXPerformer.PostedClick, app: RunningApp) async -> String? {
        guard realClicks != .never else { return nil }
        if realClicks == .ask && !pointerOKForTask {
            let q = "\(app.name) ignored a background click. Click it with your pointer? It moves back after."
            driver?.setPhase(.waiting(q), glyph: .pointer)
            switch await driver?.ask(q, options: ["Use my pointer", "For this task", "Skip"]) {
            case 0: break
            case 1: pointerOKForTask = true
            default: return nil
            }
        }
        if Apps.bringForward(pid: app.pid) { await Apps.waitFront(pid: app.pid) }
        // The real pointer clicks whatever is on top: only go ahead when that is this app.
        guard RealPointer.owner(at: c.point) == app.pid else { return nil }
        driver?.setPhase(.working("Clicking with your pointer"), glyph: .pointer)
        lastActedAt = Date()  // the take-over watch must not read this click as the user's
        RealPointer.click(c)
        lastActedAt = Date()
        return "The background click did nothing, so Prototyper Desktop clicked with the real pointer (and put it back)."
    }

    /// The engine's report in a few lines for the model.
    static func describeDrawing(_ json: String) -> String {
        guard let v = try? JSONValue.parse(json) else { return "Drawn." }
        var lines: [String] = []
        let errors: [String] = { if case .array(let a)? = v["errors"] { return a.compactMap(\.string) }; return [] }()
        let warnings: [String] = { if case .array(let a)? = v["warnings"] { return a.compactMap(\.string) }; return [] }()
        lines.append(errors.isEmpty ? "Drawn on screen." : "The drawing had errors; fix them and draw again.")
        if !errors.isEmpty { lines.append("Errors:\n- " + errors.prefix(8).joined(separator: "\n- ")) }
        if !warnings.isEmpty { lines.append("Warnings:\n- " + warnings.prefix(8).joined(separator: "\n- ")) }
        if let state = v["state"]?.string, !state.isEmpty { lines.append("On screen now:\n" + String(state.prefix(3000))) }
        if let played = v["played"]?.string { lines.append("Narration: \(played)." + (played.hasPrefix("closed") ? "" : " You can go on now (scroll, then draw the next part).")) }
        return lines.joined(separator: "\n")
    }

    /// Actions that go through synthetic keyboard or pointer events need the app in
    /// front; accessibility actions (press, set value, select) work in the background.
    static func needsFront(_ action: Action) -> Bool {
        switch action {
        case .typeText, .pressKey, .drag: return true
        case .click(_, let element, _, _, let button, let count, let modifiers):
            return element == nil || button != .left || count != 1 || !modifiers.isEmpty
        default: return false
        }
    }

    /// The rectangle to outline: the element's frame, else a small box at the point.
    static func targetRect(of action: Action, in tree: AXTree, point: CGPoint?) -> CGRect? {
        if let i = action.element, let e = tree.snapshot.element(i), !e.frame.isEmpty {
            return CGRect(x: e.frame.x, y: e.frame.y, width: e.frame.width, height: e.frame.height)
        }
        if case .typeText = action { return nil }
        if case .pressKey = action { return nil }
        guard let p = point else { return nil }
        return CGRect(x: p.x - 14, y: p.y - 14, width: 28, height: 28)
    }

    /// Read an app's window: the numbered elements and, when allowed, a screenshot.
    /// Marks the app fresh, so the next action may go ahead.
    /// After the first look at an app in a task, only the changes are sent (unless `full`), and
    /// the screenshot only when the window looks different: much less to read on every step.
    private func readState(_ app: RunningApp, full: Bool = false) async throws -> [ContentPart] {
        let old = trees[app.pid]?.snapshot
        let note = try await look(app, old: old)
        return inGroup ? [] : report(app, since: old, note: note, full: full)   // a group reports once, at its end
    }

    /// Reads the window and keeps it. Returns a remark for the model when there is no picture.
    private func look(_ app: RunningApp, old: AppSnapshot?) async throws -> String? {
        var note: String?
        var tree: AXTree
        var began = Date()   // what the user does from here on may be missing from this look
        if old == nil, let (early, at) = takeAhead(app) {
            tree = early  // read while the user was typing
            began = at
            clock.add("ahead", 0)
            if early.snapshot.screenshotPNG == nil { note = "(No screenshot: Screen Recording may be off. Work from the element list.)" }
        } else {
            tree = try await clock.time("read") { try await AXSnapshotter.snapshotInBackground(app: app) }
            if let old { tree = AXSnapshotter.renumbered(tree, like: old) }
            do {
                let frame = tree.snapshot.windowFrame
                let shot = try await clock.time("screenshot") { try await WindowCapture.capture(pid: app.pid, near: frame) }
                tree = AXSnapshotter.withScreenshot(tree, shot)
            } catch {
                note = "(No screenshot: \(error) Work from the element list.)"
            }
        }
        tree = AXSnapshotter.marking(tree, picks)
        trees[app.pid] = tree
        readAt[app.pid] = began
        fresh.insert(app.pid)
        return note
    }

    /// What the model gets to see of the last look: what changed since `old`, or all of it.
    private func report(_ app: RunningApp, since old: AppSnapshot?, note: String?, full: Bool = false) -> [ContentPart] {
        guard let tree = trees[app.pid] else { return [] }
        var parts: [ContentPart] = []
        // What Canopy knows about this app, once per task, ahead of the first look at it.
        if !noted.contains(app.pid) {
            noted.insert(app.pid)
            if let text = notes.notes(appName: app.name, bundleID: app.bundleID) { parts.append(.text(text)) }
        }
        let diff = full ? nil : old.flatMap { StateDiff.describe(from: $0, to: tree.snapshot) }
        parts.append(.text(Untrusted.wrap(diff ?? tree.snapshot.render(), source: app.name)))
        if let png = tree.snapshot.screenshotPNG {
            if diff != nil, let before = old?.screenshotPNG, let share = ScreenChange.share(before, png), share < 0.004 {
                parts.append(.text("(The window looks the same as in the last screenshot, so none is sent.)"))
            } else {
                parts.append(.imagePNG(png))
            }
        }
        if let note { parts.append(.text(note)) }
        return parts
    }

    /// Ask once per app per task, unless the user said always or never before.
    private func approve(_ app: RunningApp) async -> Bool {
        let key = app.bundleID ?? app.name
        switch approvals.status(for: key) {
        case .always: return true
        case .denied: return false
        case nil: break
        }
        driver?.setPhase(.waiting("Use \(app.name)?"), glyph: .alert)
        let askedAt = Date()
        defer { clock.add("approve", Date().timeIntervalSince(askedAt)) }
        let answer = await driver?.ask("Let Prototyper Desktop use \(app.name)?", options: ["Allow once", "Always allow", "Don't allow"])
        switch answer {
        case 0: approvals.allowOnce(key); return true
        case 1: approvals.allowAlways(key); onApprovalsChanged?(approvals); return true
        case 2: approvals.deny(key); onApprovalsChanged?(approvals); return false
        default: return false
        }
    }

    /// Words for the name pill: what is about to happen, to what.
    private func caption(for action: Action, in tree: AXTree) -> String {
        let label = action.element.flatMap { tree.snapshot.element($0) }.flatMap { $0.label ?? $0.value }
            .map { SecretMasker.mask(String($0.prefix(28))) }
        switch action {
        case .click: return label.map { "Clicking \($0)" } ?? "Clicking"
        case .setValue, .typeText: return label.map { "Typing in \($0)" } ?? "Typing"
        case .selectText: return "Selecting text"
        case .pressKey(_, let k): return "Pressing \(k)"
        case .scroll(_, _, let d, _): return "Scrolling \(d.rawValue)"
        case .drag: return "Dragging"
        case .secondaryAction(_, _, let n): return n.replacingOccurrences(of: "AX", with: "")
        default: return "Working"
        }
    }
}
