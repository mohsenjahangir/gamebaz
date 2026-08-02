import type { Genre } from "@/types/Genre";
import useData from "./useData";

const useGenre = () => useData<Genre>('/genres')

export default useGenre