import useData from "./useData";
import type { Platform } from "@/types/Platform";

const usePlatform=(()=>useData<Platform>('/platforms'))

export default usePlatform