import { describe, expect, it } from "vitest";
import type { Game, GameQuery } from "@/types/Game";
import { filterGames, getRecommendations, paginate, parseIdList, queryGames, sortGames, toggleId } from "./games";

const make = (id: number, over: Partial<Game> = {}): Game => ({
  id,
  name: `Game ${id}`,
  background_image: "",
  genre: "Shooter",
  platform: "PC (Windows)",
  publisher: "Pub",
  developer: "Dev",
  release_date: "2020-01-01",
  game_url: "https://example.com",
  short_description: "A game",
  ...over,
});

const empty: GameQuery = { platform: null, sortOrder: "", searchText: "", genre: null };
const catalogue = [
  make(1, { name: "Zed Strike", genre: "Shooter", release_date: "2021-05-01" }),
  make(2, { name: "Alpha Quest", genre: "MMORPG", platform: "Web Browser", release_date: "2023-02-01" }),
  make(3, { name: "Beta Arena", genre: "Shooter", platform: "PC (Windows), Web Browser", release_date: "2019-09-09" }),
  make(4, { name: "Chess Club", genre: "Strategy", publisher: "Board Co", release_date: "2022-03-03" }),
];

describe("filterGames", () => {
  it("returns everything with an empty query", () => {
    expect(filterGames(catalogue, empty)).toHaveLength(4);
  });
  it("searches across name, publisher and description case-insensitively", () => {
    expect(filterGames(catalogue, { ...empty, searchText: "  CHESS " }).map((g) => g.id)).toEqual([4]);
    expect(filterGames(catalogue, { ...empty, searchText: "board co" }).map((g) => g.id)).toEqual([4]);
  });
  it("filters by genre name exactly (case-insensitive)", () => {
    const genre = { id: 1, name: "shooter", image_background: "" };
    expect(filterGames(catalogue, { ...empty, genre }).map((g) => g.id)).toEqual([1, 3]);
  });
  it("filters by platform slug", () => {
    const pc = { id: 1, name: "PC", slug: "pc" };
    const browser = { id: 2, name: "Web Browser", slug: "browser" };
    expect(filterGames(catalogue, { ...empty, platform: pc }).map((g) => g.id)).toEqual([1, 3, 4]);
    expect(filterGames(catalogue, { ...empty, platform: browser }).map((g) => g.id)).toEqual([2, 3]);
  });
});

describe("sortGames / queryGames", () => {
  it("sorts by name and newest release without mutating the input", () => {
    const original = [...catalogue];
    expect(sortGames(catalogue, "name").map((g) => g.id)).toEqual([2, 3, 4, 1]);
    expect(sortGames(catalogue, "-released").map((g) => g.id)).toEqual([2, 4, 1, 3]);
    expect(catalogue).toEqual(original);
  });
  it("keeps catalogue order for an unknown sort order", () => {
    expect(sortGames(catalogue, "nonsense").map((g) => g.id)).toEqual([1, 2, 3, 4]);
  });
  it("combines filtering and sorting", () => {
    const genre = { id: 1, name: "Shooter", image_background: "" };
    expect(queryGames(catalogue, { ...empty, genre, sortOrder: "name" }).map((g) => g.id)).toEqual([3, 1]);
  });
});

describe("paginate", () => {
  it("slices pages and clamps out-of-range pages", () => {
    const items = Array.from({ length: 25 }, (_, i) => i);
    expect(paginate(items, 1, 10)).toMatchObject({ page: 1, pageCount: 3, items: items.slice(0, 10) });
    expect(paginate(items, 3, 10).items).toHaveLength(5);
    expect(paginate(items, 99, 10).page).toBe(3);
    expect(paginate([], 1, 10)).toMatchObject({ page: 1, pageCount: 1, items: [] });
  });
});

describe("getRecommendations", () => {
  it("returns nothing when nothing is saved", () => {
    expect(getRecommendations(catalogue, [])).toEqual([]);
  });
  it("prefers games sharing a genre with saved ones and excludes saved games", () => {
    const result = getRecommendations(catalogue, [1]);
    expect(result[0].game.id).toBe(3);
    expect(result[0].reason).toBe("Because you saved Zed Strike");
    expect(result.find((r) => r.game.id === 1)).toBeUndefined();
  });
  it("respects the limit", () => {
    expect(getRecommendations(catalogue, [1], 1)).toHaveLength(1);
  });
});

describe("id helpers", () => {
  it("parses only integer ids from untrusted data", () => {
    expect(parseIdList([1, "2", 3.5, null, 4])).toEqual([1, 4]);
    expect(parseIdList("nope")).toEqual([]);
  });
  it("toggles ids", () => {
    expect(toggleId([1, 2], 2)).toEqual([1]);
    expect(toggleId([1], 2)).toEqual([1, 2]);
  });
});
