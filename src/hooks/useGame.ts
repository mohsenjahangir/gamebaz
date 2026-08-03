import type { Game, GameQuery } from "@/types/Game"
import useData from "./useData"



const useGame = (gameQuery: GameQuery) => useData<Game>('/games',
    { params: { platforms: gameQuery.platform?.id, ordering: gameQuery.sortOrder, genres: gameQuery.genre?.id, search: gameQuery.searchText } })


export default useGame