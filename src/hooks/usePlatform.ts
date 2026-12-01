import { useMemo } from "react";
import useData from "./useData";
import type { Platform } from "@/types/Platform";

export default function usePlatform() {
  const requestConfig = useMemo(() => ({ params: { page_size: 20 } }), []);
  return useData<Platform>("/platforms", requestConfig);
}
