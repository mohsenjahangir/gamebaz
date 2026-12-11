import { useMemo } from "react";
import type { Game, GameQuery } from "@/types/Game";
import useData from "./useData";

export default function useGame(gameQuery: GameQuery) {
  const state = useData<Game>("/games");
  const data = useMemo(() => {
    const search = gameQuery.searchText.trim().toLocaleLowerCase();
    return state.data.filter((game) => {
      const searchableFields = [
        game.name,
        game.genre,
        game.platform,
        game.publisher,
        game.developer,
        game.short_description,
      ];
      const matchesSearch = !search || searchableFields.some((field) =>
        (field || "").toLocaleLowerCase().includes(search)
      );
      const matchesGenre = !gameQuery.genre || game.genre.toLocaleLowerCase() === gameQuery.genre.name.toLocaleLowerCase();
      const matchesPlatform = !gameQuery.platform ||
        (gameQuery.platform.slug === "pc" ? game.platform.toLocaleLowerCase().includes("pc") :
          gameQuery.platform.slug === "browser" ? game.platform.toLocaleLowerCase().includes("browser") : true);
      return matchesSearch && matchesGenre && matchesPlatform;
    }).sort((a, b) => {
      switch (gameQuery.sortOrder) {
        case "name": return a.name.localeCompare(b.name);
        case "-released": return (b.release_date || "").localeCompare(a.release_date || "");
        case "publisher": return (a.publisher || "").localeCompare(b.publisher || "");
        case "genre": return (a.genre || "").localeCompare(b.genre || "");
        case "platform": return (a.platform || "").localeCompare(b.platform || "");
        default: return 0;
      }
    });
  }, [state.data, gameQuery.searchText, gameQuery.genre, gameQuery.platform, gameQuery.sortOrder]);
  return { ...state, data };
}
