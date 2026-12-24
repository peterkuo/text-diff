# Text Diff (`text-diff`)

Live app: **https://peterkuo.github.io/text-diff/**

All apps by TaiOne: https://peterkuo.github.io/webApps/

A minimalist, 100% local text comparison tool built for non-engineers reviewing contracts, quotes, and document drafts. Paste or import two versions of text to see red/green highlights at the sentence and word/character level, plus an automatic sticky-note summary of changed **amounts, dates, percentages, and numbers**.

## Features

- **Zero upload, local-only**: All diffing runs in your browser. By default, pasted text is kept only in memory (not saved to `localStorage`) to protect privacy on shared computers. An optional local-draft toggle is available inside `?`.
- **Chinese & mixed-text friendly**: Aligns paragraphs and sentences first, then highlights word/character edits while keeping numbers, percentages, and Chinese dates intact.
- **Key numeric change summary**: Automatically extracts changed amounts, dates, rates, and numbers into a clickable sticky note with one-tap jump-to-change and summary copy.
- **Unified & side-by-side views**: Defaults to unified overlay on phones and side-by-side on wider screens, with a "Changes only" fold toggle and bottom Prev/Next navigation.
- **Relaxed or strict mode**: Ignores common PDF copy-paste line wraps by default; strict whitespace/line-break comparison can be enabled in `?`.

## Platforms & Home Screen Installation

Works on phones, tablets, and desktops (portrait phone and tablet touch-first, with side-by-side desktop support and `Ctrl+Enter` / `⌘Enter` shortcut).

- **iPhone / iPad (Safari)**: Open the live URL → Share → **Add to Home Screen** → Add.
- **Android (Chrome)**: Open the live URL → `⋮` menu → **Install** or **Add to Home screen**.

## Offline Use & Updates

- **Browser tab**: Checks for updates automatically when opened online; falls back to the last complete cache when offline.
- **Installed Home Screen app**: Keeps its installed release until you manually tap **Check for updates and install** inside `?`.
- **Single-file offline HTML**: Press `Ctrl+S` / `⌘S` or use **Download offline HTML** inside `?` to save a portable, self-contained HTML file that runs offline via `file://` without automatic updates.

## Privacy & Analytics

- Your text is never transmitted to any server.
- Online page views on `https://peterkuo.github.io/text-diff/` are counted once per visit via GoatCounter with no cookies, no URL parameters, and no user input. Offline and local usage are never counted.

## Local Development

```powershell
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## License

MIT License — © 2026 TaiOne
