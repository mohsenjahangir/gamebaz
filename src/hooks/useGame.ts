import type { Game } from "@/types/Game"
import useData from "./useData"



const useGame = (() => useData<Game>('/games'))


export default useGame