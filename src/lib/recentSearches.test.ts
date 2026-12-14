import { describe, expect, it } from "vitest";
import { addRecentSearch } from "./recentSearches";

describe("addRecentSearch", () => {
  it("ignores empty and one-letter terms", () => {
    expect(addRecentSearch(["a1"], "  ")).toEqual(["a1"]);
    expect(addRecentSearch([], "x")).toEqual([]);
  });
  it("moves repeated searches to the front without duplicates", () => {
    expect(addRecentSearch(["doom", "halo"], "HALO")).toEqual(["HALO", "doom"]);
  });
  it("keeps at most five entries", () => {
    expect(addRecentSearch(["a1", "b2", "c3", "d4", "e5"], "f6")).toEqual(["f6", "a1", "b2", "c3", "d4"]);
  });
});
