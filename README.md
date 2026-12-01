# GameBaz — Video Game Discovery

GameBaz is a responsive game-discovery interface built with React, TypeScript, Chakra UI, and the RAWG Video Games Database API. Browse a catalogue of games, search by title, filter by genre or platform, and sort the results.

## Features

- Browse games from the RAWG API
- Search games by title
- Filter by genre and platform
- Sort by relevance, date added, name, release date, popularity, or rating
- Responsive game-card grid
- Loading skeletons, empty states, and request error feedback
- Dark / light colour mode
- Typed API models and a reusable generic data-fetching hook
- Request cancellation with `AbortController`

## Tech stack

- React 19 + TypeScript
- Vite
- Chakra UI v3
- Axios
- RAWG Video Games Database API

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root and add your RAWG API key:

   ```env
   VITE_RAWG_API_KEY=your_rawg_api_key_here
   ```

   Get an API key from [RAWG API](https://rawg.io/apidocs). Do not commit `.env` to Git.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Create and preview a production build:

   ```bash
   npm run build
   npm run preview
   ```

## Architecture notes

- `services/apiClient.ts` centralizes the RAWG API client and base URL.
- `hooks/useData.ts` provides generic data loading, cancellation, and normalized error handling.
- `hooks/useGame.ts` maps the current filter state into stable API request parameters.
- `components/` contains the layout, filters, and reusable game-card UI.
- `types/` defines the API domain models.

## API key security

Vite exposes variables prefixed with `VITE_` to browser code. A RAWG key used by this frontend is therefore visible to visitors; it is not a secret. Use a key with appropriate quota restrictions and monitor its usage. For a production application requiring a private key, route requests through a backend proxy. Never commit a real key to the repository.

## Attribution

Game metadata and artwork are provided by [RAWG](https://rawg.io/). This project is an independent portfolio project and is not affiliated with RAWG.
