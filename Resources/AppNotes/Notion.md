# Notion

Notion is an Electron app: the element list often misses text inside pages. Read content from the screenshot and use the element list for controls. Edits save by themselves, and others in the workspace see them at once.

## Getting around
- cmd+p searches and opens a page; cmd+n makes a new page; cmd+[ and cmd+] go back and forward; cmd+\ shows or hides the sidebar.
- cmd+f finds text on the page; Escape then leaves the cursor at the match, a quick way to put the cursor somewhere.

## Pages are blocks
- Every line is a block: a paragraph, heading, list item, to-do, toggle, quote, code block or a database.
- Escape selects the block the cursor is in; Return on a selected block edits it again. Arrow keys move the selection; cmd+shift+up/down move the selected block.
- cmd+a inside a block with text selects that text; pressed again (or in an empty block) it selects every block on the page. With every block selected, Up or Down goes to the first or last block, then Return to edit it.
- A new page has an empty title (placeholder "New page"): click the title, type it, and press Return to start the body.

## Writing
- Type one line or block at a time, then Return. Long multi-line text in one go tends to land in a single block or lose its formatting.
- Shortcuts at the start of an empty line: "# ", "## ", "### " headings; "- " bullet; "1. " numbered; "[] " to-do; "> " toggle (not a quote); "\" " quote; "```" code block; "---" divider.
- "/" opens the block menu (type to filter, Return to pick, Escape to close); "@" mentions a page, person or date.
- cmd+b, cmd+i, cmd+u, cmd+shift+s (strikethrough), cmd+e (inline code), cmd+k (link) format selected text.
- cmd+option+0 to 9 turn the current block into: text, heading 1–3, to-do, bullet, numbered, toggle, code, page.
- In a list, Return adds the next item with its bullet (don't type the "- " again); Return on an empty item ends the list.
- In a code block Return adds a line and shift+Return leaves it; a quote block is the other way round.
- Empty blocks show grey placeholders ("Write…", "List", "To-do", "New page"): typing replaces them. Don't select or delete them.

## Databases
- A table is a database: clicking a row's title opens it as a page; other cells edit in place (click, type, Return or Escape).
- Filters and sorts in a view are shared with everyone viewing it: change them only when asked.
