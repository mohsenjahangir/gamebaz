import { useMemo } from "react";
import type { Game, GameQuery } from "@/types/Game";
import { queryGames } from "@/lib/games";
import useData from "./useData";

export default function useGame(gameQuery: GameQuery) {
  const state = useData<Game>("/games");
  const data = useMemo(() => queryGames(state.data, gameQuery), [state.data, gameQuery]);
  return { ...state, data };
}
