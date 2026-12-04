import type { Genre } from "./Genre";
import type { Platform } from "./Platform";

export interface Game {
  id: number;
  name: string;
  background_image: string;
  genre: string;
  platform: string;
  publisher: string;
  developer: string;
  release_date: string;
  game_url: string;
  short_description: string;
}

export interface GameQuery {
  platform: Platform | null;
  sortOrder: string;
  searchText: string;
  genre: Genre | null;
}
