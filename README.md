# DaVinci Workshop Guide

A small React + Vite website to help students learn **DaVinci Resolve**. It covers:

- 📁 **Folder Structure** — recommended project hierarchy + naming conventions.
- ⌨️ **Keyboard Shortcuts** — searchable, with a **Mac / Windows** toggle that swaps key glyphs (⌘ ⌥ ⇧ vs Ctrl Alt Shift).
- 🖨️ **Printable Cheat Sheet** — one-page print-friendly view of the essentials.
- 🎓 **Tutorials** — curated links from basics to advanced.

Plus a **dark mode** toggle. Everything is content-driven from `src/data/`.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Edit content

All teaching content lives in plain JS files — no CMS, no markdown pipeline:

| What                     | File                          |
| ------------------------ | ----------------------------- |
| Folder tree + tips       | `src/data/folders.js`         |
| Shortcuts (per group)    | `src/data/shortcuts.js`       |
| Tutorial links           | `src/data/tutorials.js`       |

In `shortcuts.js`, use these key tokens — they auto-translate per OS:

- `Cmd` → ⌘ on Mac, **Ctrl** on Windows (the typical "command" mapping)
- `Ctrl` → ⌃ on Mac, **Ctrl** on Windows (literal Control)
- `Alt`, `Shift`, `Enter`, `Esc`, `Space`, `Tab`, `Backspace`, `Delete`, `Up/Down/Left/Right`
- Anything else (letters, numbers, `/`, `[`) is shown literally

Example: `{ combo: 'Cmd+Shift+S', action: 'Save project as…' }`

## Deploy to GitHub Pages

1. Push this repo to GitHub (e.g. `https://github.com/<you>/davinci-workshop-guide`).
2. In the repo settings → **Pages** → set Source to **GitHub Actions**.
3. Push to `main`. The included workflow (`.github/workflows/deploy.yml`) builds with the right `base` path automatically and publishes `dist/`.

The site will appear at `https://<you>.github.io/<repo-name>/`.

> The app uses `HashRouter`, so deep links like `/#/shortcuts` work on GitHub Pages without extra server config.

## Project structure

```
src/
├── main.jsx, App.jsx, index.css
├── context/        ThemeContext, OSContext
├── components/     Navbar, ThemeToggle, OSToggle, KeyboardKey, ShortcutTable, SearchBar
├── data/           folders.js, shortcuts.js, tutorials.js   ← edit these
└── pages/          Home, FolderStructure, Shortcuts, CheatSheet, Tutorials
```

## License

Use it however you like for your workshop.
