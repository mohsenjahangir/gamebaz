import { afterEach, describe, expect, it, vi } from "vitest";
import { GameDetailsError, fetchGameDetails, parseGameDetails } from "./gameDetails";

const payload = {
  id: 7,
  title: "Test Game",
  thumbnail: "https://example.com/t.jpg",
  status: "Live",
  short_description: "Short",
  description: "  Long description  ",
  game_url: "https://example.com/play",
  genre: "MMORPG",
  platform: "PC (Windows)",
  publisher: "Pub",
  developer: "Dev",
  release_date: "2020-01-01",
  minimum_system_requirements: { os: "Windows 10", processor: "", memory: "8 GB", graphics: null, storage: "10 GB" },
  screenshots: [{ id: 1, image: "https://example.com/s1.jpg" }],
};

afterEach(() => vi.unstubAllGlobals());

describe("parseGameDetails", () => {
  it("normalises a full payload and drops empty system requirements", () => {
    const details = parseGameDetails(payload);
    expect(details.title).toBe("Test Game");
    expect(details.description).toBe("Long description");
    expect(details.requirements).toEqual([
      { label: "OS", value: "Windows 10" },
      { label: "Memory", value: "8 GB" },
      { label: "Storage", value: "10 GB" },
    ]);
    expect(details.screenshots).toHaveLength(1);
  });

  it("tolerates missing optional data (no fabricated values)", () => {
    const details = parseGameDetails({ id: 1, title: "Bare", game_url: "https://example.com" });
    expect(details.requirements).toEqual([]);
    expect(details.screenshots).toEqual([]);
    expect(details.description).toBeNull();
    expect(details.status).toBeNull();
  });

  it("rejects payloads missing required fields", () => {
    expect(() => parseGameDetails({ title: "No id" })).toThrow();
  });
});

describe("fetchGameDetails", () => {
  const respond = (status: number, body: unknown = {}) =>
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: status < 400, status, json: async () => body }));

  it("returns parsed details on success", async () => {
    respond(200, payload);
    await expect(fetchGameDetails(7)).resolves.toMatchObject({ id: 7, title: "Test Game" });
  });

  it.each([
    [404, "not-found"],
    [429, "rate-limited"],
    [503, "unavailable"],
  ])("maps HTTP %i to %s", async (status, kind) => {
    respond(status);
    await expect(fetchGameDetails(7)).rejects.toMatchObject({ name: "GameDetailsError", kind });
  });

  it("reports malformed JSON bodies as invalid", async () => {
    respond(200, { nope: true });
    await expect(fetchGameDetails(7)).rejects.toBeInstanceOf(GameDetailsError);
    await expect(fetchGameDetails(7)).rejects.toMatchObject({ kind: "invalid" });
  });
});
