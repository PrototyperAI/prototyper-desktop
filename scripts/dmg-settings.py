# dmgbuild settings for the download: the app on the left, Applications on the right, on our own background.
# scripts/release.sh runs it as: dmgbuild -s scripts/dmg-settings.py -D app=… -D background=… "Prototyper Desktop" out.dmg
# The icon spots match tools/dmg/background.swift (640×400, centres at 160,190 and 480,190).
import os.path

app = defines["app"]  # noqa: F821, dmgbuild provides `defines`
name = os.path.basename(app)

format = "ULFO"
filesystem = "APFS"
files = [app]
symlinks = {"Applications": "/Applications"}
icon_locations = {name: (160, 190), "Applications": (480, 190)}
# No hide_extensions: it marks the app with Finder info, which a strict signature check counts as foreign data.
# Finder hides ".app" on its own anyway.

background = defines["background"]  # noqa: F821
window_rect = ((200, 120), (640, 400))
default_view = "icon-view"
show_status_bar = False
show_tab_view = False
show_toolbar = False
show_pathbar = False
show_sidebar = False
arrange_by = None
icon_size = 128
text_size = 13
