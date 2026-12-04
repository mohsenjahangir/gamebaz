import type { Platform } from "@/types/Platform";

const platforms: Platform[] = [
  { id: 1, name: "PC", slug: "pc" },
  { id: 2, name: "Browser", slug: "browser" },
];

export default function usePlatform() {
  return { data: platforms, loading: false, error: null };
}
