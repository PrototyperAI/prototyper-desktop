# Security

Prototyper Desktop reads the screen and acts in other apps, so we take reports about it seriously.

## Reporting a problem

Please don't open a public issue for a security problem. Report it privately on GitHub instead: on this
repository's **Security** tab, choose **Report a vulnerability**. Tell us what you found, how to reproduce it,
and which version you used (the menu bar's **About** shows it).

We aim to answer within a few working days, to keep you posted while we fix it, and to credit you in the
release notes if you'd like that.

## What counts

Anything that lets the app, the model or someone else get around what the app promises, for example:

- acting in an app the user didn't approve, or in a blocked app (Keychain Access, password managers,
  terminals);
- typing into password fields, or skipping the confirmation before sending, deleting or paying;
- text on screen or on a web page being followed as an instruction;
- the local MCP server (`127.0.0.1:47612`) answering without its key, or the key reaching other processes
  or files that other users can read;
- screenshots, screen text or task logs leaving the Mac other than to the model and servers the user chose.

What the chosen AI model itself does with what it is sent is up to its vendor.

## Supported versions

Only the latest release gets fixes.
