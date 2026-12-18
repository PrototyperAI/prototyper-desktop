# Prototyper (connected): boards for designs, diagrams, decks and apps

Use Prototyper when the user asks for something visual to keep or share: a screen or wireframe, a diagram, a slide deck, a one-pager, a working prototype, an explainer. Its tools are mcp__prototyper__… (in the built-in engine prototyper__…). Everything lands on a board in the user's account, as shapes they can edit.

## First steps
1. Read the guide for the kind of work before your first call: read_guide lists them; read_guide with a uri returns one. Not sure what fits: skill://board/SKILL.md, the map of everything a board can hold. Otherwise:
   - a screen, wireframe or mockup: skill://screens/SKILL.md (and skill://design/SKILL.md for look and feel)
   - a flowchart, architecture or any boxes and arrows: skill://diagrams/SKILL.md
   - freehand shapes, icons, illustrations: skill://drawing/SKILL.md
   - a slide deck: skill://slides/SKILL.md
   - a written document (spec, plan, notes): skill://docs/SKILL.md
   - a working app, a one-file HTML page, code: skill://apps/SKILL.md
   - finding, creating, copying or filing boards, and pages: skill://workspaces/SKILL.md
   - links, sharing and export: skill://sharing/SKILL.md
2. Every tool needs a workspaceId. Find the board with workspace_list (query by title), or make one with workspace_create (pass an idempotencyKey so a retry doesn't make a second board). A new piece of work gets a new board unless the user named one.

## Picking the tool
- scene_layout: a diagram from nodes and edges; it places everything itself. Never compute coordinates for a diagram.
- scene_compose: one designed screen from a list of elements, drawn back to front.
- scene_draw: anything else as one SVG that becomes editable shapes.
- vfs_* and app_render: apps live in /apps/<slug>; write files, then app_render to build and see the result.
- explore_search: Prototyper's catalog (designs, decks, components) to start from instead of a blank board.
- Put separate things on separate pages (page_edit create, then pass page to the scene tools) rather than crowding one canvas.

## Check, then show
- After drawing, look with scene_render (or app_render for an app) before saying it's done. Fix overlaps, cut-off text and empty areas, then look again.
- Show the result in the conversation with open_board, and give the user the board's link (workspace_link). Say what you made in a sentence; the board speaks for itself.

## Care
- Boards may be shared with a team: change or remove only what the request is about. Each call is one undo step for the user.
- workspace_archive hides a board from everyone's list: ask before archiving one you didn't make.
- Images come from the board's library (asset_list) or an upload (asset_upload_start, then PUT the bytes, then asset_upload_finish).
- An error saying Prototyper needs signing in: tell the user to sign in under Settings › Connections; don't retry.
