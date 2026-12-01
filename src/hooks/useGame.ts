import { useMemo } from "react";
import type { Game, GameQuery } from "@/types/Game";
import useData from "./useData";

export default function useGame(gameQuery: GameQuery) {
  const requestConfig = useMemo(() => ({
    params: {
      platforms: gameQuery.platform?.id,
      ordering: gameQuery.sortOrder || undefined,
      genres: gameQuery.genre?.id,
      search: gameQuery.searchText.trim() || undefined,
      page_size: 24,
    },
  }), [gameQuery.platform?.id, gameQuery.sortOrder, gameQuery.genre?.id, gameQuery.searchText]);
  return useData<Game>("/games", requestConfig);
}
