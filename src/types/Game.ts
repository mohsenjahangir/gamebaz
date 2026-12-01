import type { Genre } from "./Genre";
import type { Platform } from "./Platform";

export interface Game {
  id: number;
  name: string;
  background_image: string | null;
  parent_platforms: { platform: Platform }[];
  metacritic: number | null;
  rating_top: number;
}

export interface GameQuery {
  platform: Platform | null;
  sortOrder: string;
  searchText: string;
  genre: Genre | null;
}
