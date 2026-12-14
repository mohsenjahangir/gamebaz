import type { Game, GameQuery } from "@/types/Game";

export type Recommendation = { game: Game; score: number; reason: string };

const norm = (value: string | undefined | null) => (value ?? "").trim().toLocaleLowerCase();

export function matchesPlatform(game: Game, platformSlug: string | undefined): boolean {
  if (!platformSlug) return true;
  const platform = norm(game.platform);
  if (platformSlug === "pc") return platform.includes("pc");
  if (platformSlug === "browser") return platform.includes("browser");
  return true;
}

export function filterGames(games: Game[], query: GameQuery): Game[] {
  const search = norm(query.searchText);
  const genre = query.genre ? norm(query.genre.name) : null;
  return games.filter((game) => {
    const matchesSearch =
      !search ||
      [game.name, game.genre, game.platform, game.publisher, game.developer, game.short_description].some(
        (field) => norm(field).includes(search),
      );
    return matchesSearch && (!genre || norm(game.genre) === genre) && matchesPlatform(game, query.platform?.slug);
  });
}

const sorters: Record<string, (a: Game, b: Game) => number> = {
  name: (a, b) => a.name.localeCompare(b.name),
  "-released": (a, b) => (b.release_date || "").localeCompare(a.release_date || ""),
  publisher: (a, b) => (a.publisher || "").localeCompare(b.publisher || ""),
  genre: (a, b) => (a.genre || "").localeCompare(b.genre || ""),
  platform: (a, b) => (a.platform || "").localeCompare(b.platform || ""),
};

/** Returns a new, sorted array. Unknown or empty sort orders keep the catalogue order. */
export function sortGames(games: Game[], sortOrder: string): Game[] {
  const compare = sorters[sortOrder];
  return compare ? [...games].sort(compare) : [...games];
}

export function queryGames(games: Game[], query: GameQuery): Game[] {
  return sortGames(filterGames(games, query), query.sortOrder);
}

export function paginate<T>(items: T[], page: number, pageSize: number) {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), pageCount);
  return { page: current, pageCount, items: items.slice((current - 1) * pageSize, current * pageSize) };
}

/** Recommends unsaved games that share genres (weighted 3x) and platforms with the saved ones. */
export function getRecommendations(catalogue: Game[], savedIds: number[], limit = 4): Recommendation[] {
  const saved = new Set(savedIds);
  const savedGames = catalogue.filter((game) => saved.has(game.id));
  if (!savedGames.length) return [];

  const genreCounts = new Map<string, number>();
  const platformCounts = new Map<string, number>();
  for (const game of savedGames) {
    const genre = norm(game.genre);
    const platform = norm(game.platform);
    if (genre) genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1);
    if (platform) platformCounts.set(platform, (platformCounts.get(platform) ?? 0) + 1);
  }

  return catalogue
    .filter((game) => !saved.has(game.id))
    .map((game) => {
      const genreScore = genreCounts.get(norm(game.genre)) ?? 0;
      const platformScore = platformCounts.get(norm(game.platform)) ?? 0;
      const similar = savedGames.find((candidate) => norm(candidate.genre) === norm(game.genre));
      return {
        game,
        score: genreScore * 3 + platformScore,
        reason: genreScore && similar ? `Because you saved ${similar.name}` : "Matches your platform preferences",
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || (b.game.release_date || "").localeCompare(a.game.release_date || ""))
    .slice(0, limit);
}

export const parseIdList = (raw: unknown): number[] =>
  Array.isArray(raw) ? raw.filter((id): id is number => Number.isInteger(id)) : [];

export const toggleId = (ids: number[], id: number): number[] =>
  ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
