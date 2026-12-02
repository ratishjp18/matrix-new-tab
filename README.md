# Matrix New Tab

A Chrome extension that replaces the new tab page with an animated Matrix code rain background and customizable app shortcuts.

## Features

- **Matrix Code Rain** — Katakana + Latin characters falling in columns with glowing trails
- **Highlight columns** — ~12% of columns are extra bright for depth
- **Phosphor glow** — optional CRT-style green glow on characters
- **Multi-page app grid** — 2 rows × 6 columns per page, pages added automatically as you add apps
- **Folders** — iPhone-style folder tiles; click one to drill down into its apps over the matrix background, scroll / Esc / click outside to go back
- **Manage apps** — add, delete and reorder apps and folders from Settings → *Manage apps* (drag and drop or ▲/▼); add apps into folders; *Restore default apps* resets everything
- **Scroll navigation** — scroll, arrow keys, `Ctrl+1…9`, page dots, or swipe to switch pages
- **Quick search** — start typing to open Google search
- **Digital clock** — 12h / 24h, hidden automatically while a folder is open
- **Incognito shortcut** — opens an Incognito window (enable *Allow in Incognito* for the extension)
- **Settings** — tile size, rain speed, stream gap, density, language (mix / English / numbers), glow, tile labels, clock, idle float / glow, reset to defaults

## Customizing apps

Open **Settings → Manage apps**:

- **Add app** — name and URL; icon URL is optional (the site's favicon is used otherwise). Choose *Home screen* or an existing folder as the destination.
- **Create folder** — type a name and click *Create folder*, then add apps into it.
- **Delete** — the ✕ on any app, folder, or app inside a folder.
- **Reorder** — drag rows or use ▲ / ▼.

Changes are stored in `chrome.storage.local` on this browser. The built-in defaults live in `js/app.js` (`PAGE1_APPS`, `OVERFLOW_APPS`); custom icons go in `app-icons/`.

## Install

1. Clone or download this repo
2. Go to `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked** → select this folder

## Generate Icons

```powershell
.\generate-icons.ps1
```
