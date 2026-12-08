# personal-website

My portfolio: a small Ubuntu-like desktop with a terminal behind it. 🖥️ Visit it at **[mishallic.github.io/personal-website](https://mishallic.github.io/personal-website/)**.

It lands on the desktop, where a short overview (experience, projects, interests) sits in the top-right corner
and a dock opens Files and a text editor. The Terminal icon (or `#cli` in the url) opens a shell that works
like Linux: `ls`, `cd`, `cat`, Tab completion and ↑ / ↓ history. Type `help` for the full list.

## 📸 Screenshots

| Terminal | Desktop mode |
|---|---|
| ![The terminal with the help table and the about page open in the reader](docs/screenshots/terminal.png) | ![The Ubuntu-like desktop with the Files window and a project open in the text editor](docs/screenshots/desktop.png) |

| Reading a project | On a phone |
|---|---|
| ![A project README rendered in the reader, with a results table](docs/screenshots/reader.png) | ![The terminal on a phone, with the reader stacked under it](docs/screenshots/mobile.png) |

## ✨ What it does

- **Terminal.** A prompt with a blinking block cursor, a bounded command history, Tab completion that only
  offers what the command can act on, and `ls` that colours folders the Ubuntu way.
- **Commands.** `ls`, `cd`, `cat`, `close`, `clear`, `help`, plus shortcuts `about`, `projects`,
  `links`, `readme` and `gui`. Every command has a one-line description in `help`.
- **Reader.** Files open in a side panel with proper reading typography (Inter, a measured line width,
  styled headings, tables and code). It renders markdown.
- **Desktop mode** (the landing page). Top bar with a clock, the overview in the top-right corner, a dock, a Files window that browses the same directory tree,
  and a Text Editor window for files. The wallpaper is a generative flow field in blue on black, drawn fresh on every visit.
- **Content from GitHub.** The `projects` directory is generated from the repositories pinned on my
  profile plus a short extra list in the script, README included, so the site works without a database.
- **Responsive.** The reader stacks under the terminal on phones; the desktop fills the screen.

## 🧱 Stack

| Part | What |
|---|---|
| `frontend/` | React (Create React App), Redux Toolkit, plain CSS, react-markdown + remark-gfm |
| `backend/` | Node.js, Express, MySQL (mysql2). Serves `/projects`, `/blogs` and `/log` |
| `.github/workflows/pages.yml` | Builds the frontend and publishes it to GitHub Pages on every push to `main` |
| `scripts/` | Content tooling (the pinned-projects generator) |
| `docker-compose*.yml` | Local full stack: frontend, API, MySQL and adminer |

### How it fits together

- **CLI** (`features/CLI`): the input line and the log. Every keystroke lands here; submitted lines go to
  the command processor.
- **Command processor** (`features/CMDProcessor`): parses the line, resolves it against the directory tree
  and dispatches store actions.
- **Store** (`store/`): the directory tree, working directory, command history, reader state and the
  terminal/desktop mode. Database rows are merged over the bundled content at runtime.
- **Reader** and **GUI** (`features/Reader`, `features/GUI`): two presentations of the same store.

## 🚀 Run it locally

**Full stack with Docker Compose** (frontend on :3000, API on :8000, MySQL on :3308, adminer on :8080):

```sh
cp env_file_example env_file                 # MySQL credentials
cp backend/.example.env backend/.env         # API settings, DB_HOST=mysql inside compose
docker compose -f docker-compose.local.yml up --build
```

**Frontend only** (no database: projects come from the bundled list):

```sh
cd frontend && npm install && npm start
```

**Backend only** against an existing MySQL:

```sh
cd backend && npm install && cp .example.env .env   # edit DB_* in .env
npm start
```

**Tests:** `cd frontend && CI=true npm test` (19 tests across the CLI, the store and the desktop).

## ☁️ Deploy on GitHub Pages

Every push to `main` runs `.github/workflows/pages.yml`: it installs the frontend, runs the tests, builds
it with `PUBLIC_URL=/personal-website` and publishes `frontend/build` to GitHub Pages. One-time setup:
**Settings → Pages → Source: GitHub Actions**.

Pages serves static files only, so the Express API is not deployed: projects come
from the bundled list. The backend still runs locally with Docker Compose.

## ✍️ Editing the content

| What | Where |
|---|---|
| `about`, `links`, `readme` pages | `frontend/src/content/about.js`, `links.js`, `readme.js` (markdown strings) |
| `projects` | `frontend/src/content/projects.json`, generated from the pinned repos (see below), plus `agent-skills` from `frontend/src/content/skills.js` |
| Blog posts | hidden for now (`SHOW_BLOG` in `frontend/src/store/structure.js`); posts live in the `blog` table in MySQL |
| Colours | CSS variables at the top of `frontend/src/index.css` |
| Icons | rendered from `frontend/public/icon.svg` |
| Wallpaper | `frontend/src/features/GUI/Wallpaper.js` (palette and code overlay at the top) |

Refresh the projects (metadata and README of each pinned repository, plus `EXTRA_REPOS` in the script):

```sh
GITHUB_TOKEN=<token> node scripts/pinned-projects.js Mishallic
```

The token is optional but avoids GitHub's limit of 60 anonymous requests per hour.

## 🙏 Credits

- Fonts: Azeret Mono, Inter and Ubuntu via Google Fonts.
