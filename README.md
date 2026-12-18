# 2027 LOCK IN ✳

A clean, private-by-default personal operating system for building a better year. Plan goals, manage daily tasks, track habits, run focused work sessions, and journal your progress.

## Features
- **Overview dashboard** with year progress, tasks, habits, streaks, goals and focus totals.
- **Tasks** with due dates, priority, categories, filters and completion tracking.
- **Habit tracker** with daily check-ins and current streaks.
- **Goals** with descriptions and adjustable progress.
- **Focus timer** with 25/5/15 minute presets and session tracking.
- **Daily journal** with wins, lessons and notes.
- **Dark and light themes**, responsive mobile layout, keyboard-friendly controls.
- **Local-first storage** using browser localStorage. No account, server or API key required.
- **Export/import backup** so your data stays portable.

## Run locally
No build step or dependencies are needed.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, run:
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Automated checks

Run the browser test suite locally with Node.js installed:

```bash
npm install
npx playwright install chromium
npm test
```

GitHub Actions runs a JavaScript syntax check and the Chromium browser tests whenever code is pushed to `main` or a pull request targets `main`. Open the **Actions** tab to see the results.

## Deploy
This is a static website. Enable **GitHub Pages** in repository Settings → Pages → Deploy from a branch → `main` → `/ (root)`. Your site will be published at the GitHub Pages URL shown in settings.

## Privacy and data
All entries are stored in this browser on this device. Clearing browser storage will remove them, so export regular backups. The app does not send your data to a server.

## Project structure
- `index.html` — application structure
- `styles.css` — responsive visual design
- `app.js` — application logic and local persistence
- `manifest.webmanifest` — installable web app metadata
- `assets/icon.svg` — app icon

## License
MIT. See [LICENSE](LICENSE).
