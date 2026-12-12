# GameBaz — Free-to-Play Game Discovery

A responsive game-discovery application built with React, TypeScript, Vite and Chakra UI. GameBaz consumes the public FreeToGame catalogue directly, so the deployed demo works without an API key or account.

**Live demo:** https://gamebaz-pi.vercel.app/  
**Source:** https://github.com/mohsenjahangir/gamebaz

## Features

- Live catalogue of free-to-play PC and browser games
- Search by title
- Filter by genre and platform
- Sort by title, release date, publisher, genre and platform
- Switch between grid and compact list views
- Choose 12, 24 or 48 games per page
- Export saved game IDs as a portable JSON file
- Share game pages directly or copy their links
- Press / to jump straight to game search
- Save favourite games locally without requiring an account
- Personalized recommendations based on genres and platforms of saved games
- “Surprise me” picker to choose a random game from the current catalogue
- Responsive discovery layout and game cards
- Loading skeletons, empty states, request errors and retry
- Accessible controls and keyboard focus states
- Game details dialog with the full description, screenshots, status and minimum system requirements (fetched on demand, only real FreeToGame data is shown)
- Recent searches (saved on Enter) and a persistent play queue

## Stack

React 19 · TypeScript (strict) · Vite · Chakra UI v3 · Axios · Zod · FreeToGame API · Vitest · Testing Library · Playwright · ESLint

## Run locally

```bash
npm install
npm run dev
```

No API key or environment file is required. During development Vite proxies `/api/*` to the public FreeToGame API; in production the same paths are served by the Vercel functions in `api/`.

## Environment variables

None. FreeToGame is a public API without a key. (`.env.example` documents this.)

## Development commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Strict TypeScript project build check |
| `npm test` | Vitest unit and component tests |
| `npm run e2e` | Playwright tests (desktop and 390px mobile) against a production build, with the API mocked |
| `npm run build` | Type-check and create the production build |
| `npm run preview` | Serve the production build |

First-time e2e setup: `npx playwright install chromium`, or run `PW_CHANNEL=chrome npm run e2e` to use an installed Chrome.

## Testing

- **Unit tests:** catalogue search, genre/platform filtering, sorting, pagination, taste-based recommendations, recent-search history, id parsing, and runtime validation/error mapping of the game-details API.
- **Component tests:** the game details dialog (loading, success, failure with retry, Escape to close, save/queue actions).
- **End-to-end tests:** search, details with screenshots and requirements, failure and retry paths, saved games persisting across reloads, and the catalogue error state. The FreeToGame API is mocked so runs are deterministic.

## Architecture

```text
api/                  Vercel functions proxying FreeToGame (games list, single game)
src/
  components/         game/ filter/ layout/ common/ ui/ (Chakra snippets)
  hooks/              useData (list fetching with abort), useGameDetails, useLocalStorage, useModalBehavior
  lib/                Pure catalogue logic: filtering, sorting, pagination, recommendations
  services/           API client and zod-validated game-details service
  types/              Shared domain types
e2e/                  Playwright specs
```

- **Pure logic is separated from UI.** Filtering, sorting, pagination and recommendations live in `lib/games.ts` and are tested without React.
- **External data is validated at runtime.** The details endpoint is parsed with Zod; optional data is simply omitted, never invented.
- **Resilient requests.** All requests are cancellable; 404, rate-limit (429), upstream failures and malformed responses each produce a clear message and a retry action.
- **Hydration-safe persistence.** Favourites, queue and recent searches use a `useSyncExternalStore`-based localStorage hook with validated parsing.
- **Performance.** The details dialog is code-split; Chakra UI and icons are split into separate vendor chunks.

## API and attribution

Game listings, descriptions, platform metadata, screenshots and artwork are provided by [FreeToGame](https://www.freetogame.com/). Its public API requires no key. The catalogue focuses on free-to-play titles rather than the entire paid-games market. Please retain the attribution link in the application.
