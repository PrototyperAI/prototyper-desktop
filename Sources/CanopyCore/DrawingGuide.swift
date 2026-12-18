import Foundation

/// How the model draws on the screen: the draw tool runs a short JavaScript program
/// that lays Prototyper's canvas over the app's window (Canopy's canvas engine,
/// Resources/DrawStage, built from tools/drawstage).
public enum DrawingGuide {
    public static let toolDescription = """
    Draw on the screen over an app's window to SHOW the user something instead of doing it: which control to use, \
    the steps in order, a quick diagram, or a 3D model that explains an idea. It looks like the Prototyper canvas \
    laid over their desktop. Call get_app_state for the app first; coordinates are pixels of its latest screenshot \
    (W and H are its size). The program is JavaScript; each statement adds a mark, and marks appear one after \
    another. A new draw replaces the last one, unless it starts with keep(); code "" clears it. The result lists every mark (id, box) plus errors \
    and warnings, so you can fix things and draw again. The drawing stays up after done.

    On real things (Prototyper's selection chrome; use the element frames from get_app_state):
      select(x, y, w, h, "name")      THE way to say "this one": selection outline with handles, name in a blue tag
      hover(x, y, w, h, "name")       lighter: "look here" / "rest the pointer here"
      ring(x, y, w, h, "name")        an area Prototyper Desktop is working on or talking about
      cursor(x, y, "Click")           a pointer whose tip is at x, y, with a name pill
      step(x, y, 1)                   numbered badge; put it just outside the corner of what it numbers
      pill(x, y, "words")             a name pill, top-left at x, y ({anchor: 'middle'} centres it)
      measure([x1, y1], [x2, y2])     a measured gap, labelled with its length (or measure(a, b, "text"))
      marquee(x, y, w, h)             a grey drag-selection box
      focus(x, y, w, h)               dim the rest of the window (first statement)
    Going on with the drawing that is on screen, by the ids the last result listed (m1, m2, ...):
      keep()                          first statement: what is there stays, and the rest of the program adds to it
      erase("m3", "m4")               take marks away (a board goes with everything on it)
      change("m2", {text, color, x, y, w, h, fill, dash, from, to})   change a mark where it is; arrows tied to it follow
      mark("m2")                      its handle, to draw an arrow to it
      Use this for a follow-up ("make that one red", "and where does this go?") rather than drawing everything again. \
    Scenes, 3D figures and captions can be erased but not changed.
    Canvas on calm, empty space (never over content the user needs):
      board(x, y, w, h, "title")      a piece of canvas: dot grid, rounded, shadow. Put diagrams on one.
      frame(x, y, w, h, "name")       sticky(x, y, "note", {color})  (sticky is about 240 px square)
      rect(x, y, w, h, {text, color, fill, dash, corner, shadow})   ellipse(...) triangle(...)
      text(x, y, "words", {size: 's'|'m'|'l', color, w})
      arrow(from, to, {label, bend, start, end, dash})   from/to: [x, y] or a shape (it then binds to the shape)
      line([[x, y], ...], {curve: true})   draw([[x, y], ...]) a freehand pen stroke (circle or underline things)
      Options: color black gray light-gray white blue cyan green yellow orange red violet indigo (default indigo; \
    sticky yellow), fill none|tint|solid|hatch|dots, dash solid|dashed|dotted|draw, size s|m|l|xl, corner none|s|m|l, \
    shadow none|s|m|l, heads none|arrow|triangle|dot. Shapes return a handle: a.cx a.cy a.right a.bottom a.center ...
    3D (three.js: a lit model on the desktop with a soft shadow, turning slowly):
      const f = figure(x, y, w, h, {tilt: 20, turn: 30, spin: 1, zoom: 1})
      const base = f.box({size: [2, 0.4, 1], radius: 0.1, at: [0, 0.2, 0], color: 'gray', mat: 'steel'})
      f.cylinder({r, h, top})  f.cone({r, h})  f.sphere({r})  f.capsule({r, h})  f.torus({r, tube})  f.tube({r, inner, h})
      f.gear({teeth, r, w, hole})  f.lathe({profile: [[r, y], ...]})  f.extrude({outline: [[x, y], ...], depth})
      f.pipe({points: [[x, y, z], ...], r})  f.arrow({points, r})
      Every part: at [x, y, z] (y up), rot [deg, deg, deg], scale, color (palette or #hex), \
    mat plastic|matte|metal|glass|glow|steel|gold|brass|copper|wood|rubber, parent: another part.
      Motion: part.spin({axis, period}) .bob({amount, period}) .pulse() .orbit({center, period}) .path(points, {period})
      f.label([x, y, z], "words") pins a name pill to a point. Keep figures to 3 to 30 parts.
    Narrated walk-through (explaining something ON the screen: an app, a page, a form). Mix marks and stickies \
    with captions; each caption is shown as a subtitle and read aloud, and what follows waits until it has been said:
      caption("This is where your invoices live.")  select(...)  caption("Click New to start one.")  step(...)  sticky(...)
    Mark words on the page by their text, not by pixels: they are found through Accessibility when their turn comes, \
    exactly where they are, and scrolled to if they are off screen. Copy the words exactly as the page shows them \
    (a phrase, a number, a sentence; nth: 1 picks the second match):
      highlight("85% of world GDP")                     a highlighter swept over the words
      highlight("Putin joined by video", {as: 'box', note: "first summit since 2021"})   as: marker | box | underline
      reveal("Key takeaways")                           once everything before it has been said, scroll the page until
                                                        these words sit a third of the way down; earlier page marks fade
    A whole tour fits in ONE draw: caption → highlight → reveal → caption → highlight → … It plays like a video, \
    scrolling as it goes, and answers once it has been said. Marks placed by your screenshot's pixels move with the \
    page when it scrolls, and hide while their spot is out of view; after a reveal, prefer highlight() for words. Lift a chart, photo or table into a card with sc.shot(n), n its element number.
    Example over an article:
      caption("This piece covers the G20 summit, the last event of America's year in charge.")
      highlight("the last event of America's year")
      reveal("Putin")
      caption("Putin joined by video, his first summit since 2021, and the war still splits the group.")
      highlight("joined by video", {note: "first time since 2021"})
    Explainers (understanding an idea: any topic, from maths to the G20 or how a loan works). A big card that plays \
    in 3 to 6 steps, each step's caption read aloud. Every step must SHOW something (a box, bars, text, an arrow, \
    a graph, a formula); never captions alone:
      const sc = scene("Title")   big and centred; its size is sc.w x sc.h card pixels (x right, y down from its top-left)
      sc.box(x, y, w, h, {text, color})   a labelled box: members, parts, stages      sc.arrow(a, b, {label})
      sc.bars(x, y, w, h, [{label: "G20", value: 85}, ...], {unit: "%", max})   a bar chart that grows bar by bar
      sc.shot(12)   element [12] from get_app_state, by its exact frame (sharp). Or a rectangle:
      const s = sc.shot([x, y, w, h], {at})   a piece of the real screen (screenshot pixels) lifts into the card, enlarged;
          s.map([x, y]) gives where a point of the screen landed, to point at it with arrows and boxes
      sc.axes({x: [-3, 3], y: [-1, 9], equal, step})   maths coordinates (y up) from here on; before it, card pixels
      sc.step("One short sentence the caption says")   starts the next step; what follows plays in it, in order
      sc.step("Sentence", () => { rect(...); text(...); arrow(a, b) })   a slide: any marks drawn inside show while that step\
        plays and give way to the next step's slide. Lay it out in any pixels you like; it is scaled and centred in the card
      sc.plot(x => x * x, {color, label: "y = x^2", from, to})   sc.curve(t => [x, y], {t: [0, 1]})
      sc.tangent(f, x, {dot, length})   a tangent that turns as {dot} runs along the curve
      sc.line(a, b)  sc.arrow(a, b, {label})  sc.polygon(points)  sc.circle(c, r)  sc.area(f, a, b)  sc.dot(p, {label})
      sc.tex(p, "\\frac{a+b}{2}", {size})   typeset maths (^ _ \\frac \\sqrt \\sum \\int \\pi \\theta \\left( \\right) …)
      sc.text(p, "words")
      a.become(b) → b: a turns into b (curves morph; equations rearrange, matching symbols slide). Chain it.
      d.along(curve, {from, to, secs})  a.flash()  a.fade()  a.shift([dx, dy])  sc.wait(secs)  sc.together(() => {...})
      Plan 3 to 5 steps, one idea each. Captions are spoken, so each costs the user 5 seconds or more: one short \
    sentence, as you'd say it. Formulas in tex, never in text.
    What makes an explanation easy to follow:
      Draw the thing itself, recognisable before anyone reads a label: a phone as a tall rounded rect with lines in it, \
    money as a coin or a stack, a document as a page with lines, people as dots in a group. A row of boxes with words \
    in them is the last resort.
      One idea per step, with one thing standing out in colour and the rest in gray. Carry the same object on from step \
    to step and change it, rather than starting over.
      The caption tells the story; the picture holds names and numbers only, three words at most. Never repeat the \
    caption in the picture.
      Show an amount by its size (bars, areas, counts), a change as before and after, an order from left to right.
      Arrows start and end at the edge of what they join, and never run through words.
      Use only facts from the page or that you are sure of. Never make up a number to fill a chart.
    Helpers: W H range lerp mid dist polar min max round sin cos PI.
    Rules: draw only what helps, with few marks, placed exactly on the real things; keep names to a word or two. \
    Name pills must not overlap; the result warns when they do. Never draw over passwords or private content.
    """
}
