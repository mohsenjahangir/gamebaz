# GameBaz — Free-to-Play Game Discovery

A responsive game-discovery application built with React, TypeScript, Vite and Chakra UI. GameBaz consumes the public FreeToGame catalogue directly, so the deployed demo works without an API key or account.

**Live demo:** https://gamebaz-pi.vercel.app/  
**Source:** https://github.com/mohsenjahangir/gamebaz

## Features

- Live catalogue of free-to-play PC and browser games
- Search by title
- Filter by genre and platform
- Sort by title, release date, publisher, genre and platform\n- Switch between grid and compact list views\n- Choose 12, 24 or 48 games per page\n- Export saved game IDs as a portable JSON file\n- Share game pages directly or copy their links\n- Press / to jump straight to game search
- Save favourite games locally without requiring an account
- Personalized recommendations based on genres and platforms of saved games
- “Surprise me” picker to choose a random game from the current catalogue
- Responsive discovery layout and game cards
- Loading skeletons, empty states, request errors and retry
- Accessible controls and keyboard focus states

## Interactive experience

- The 3D genre-world explorer uses CSS perspective and real genre artwork; selecting a world applies the matching live catalogue filter.
- The scene is built with native CSS transforms and semantic buttons, without a WebGL runtime or extra 3D dependency.

## Stack

React 19 · TypeScript · Vite · Chakra UI v3 · Axios · FreeToGame API

## Run locally

```bash
npm install
npm run dev
```

No API key or environment file is required.

## Production build

```bash
npm run build
npm run preview
```

## API and attribution

Game listings, descriptions, platform metadata and artwork are provided by [FreeToGame](https://www.freetogame.com/). Its public API requires no key. The catalogue focuses on free-to-play titles rather than the entire paid-games market. Please retain the attribution link in the application.
