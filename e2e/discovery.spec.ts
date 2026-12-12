import { expect, test, type Page } from "@playwright/test";

// The suite never hits the real FreeToGame API: responses are mocked for determinism.
const games = [
  { id: 1, title: "Alpha Strike", thumbnail: "http://localhost:4173/favicon.svg", short_description: "Fast shooter", game_url: "https://example.com/1", genre: "Shooter", platform: "PC (Windows)", publisher: "North Studio", developer: "North Dev", release_date: "2022-01-10" },
  { id: 2, title: "Beta Realms", thumbnail: "http://localhost:4173/favicon.svg", short_description: "Fantasy MMO", game_url: "https://example.com/2", genre: "MMORPG", platform: "Web Browser", publisher: "Realm Co", developer: "Realm Dev", release_date: "2020-06-01" },
  { id: 3, title: "Gamma Tactics", thumbnail: "http://localhost:4173/favicon.svg", short_description: "Turn-based strategy", game_url: "https://example.com/3", genre: "Strategy", platform: "PC (Windows)", publisher: "Tactic Inc", developer: "Tactic Dev", release_date: "2023-03-03" },
];

async function mockApi(page: Page, options: { detailStatus?: number } = {}) {
  await page.route("**/api/games", (route) => route.fulfill({ json: games }));
  await page.route("**/api/game?id=*", (route) => {
    if (options.detailStatus && options.detailStatus >= 400) return route.fulfill({ status: options.detailStatus, json: { message: "nope" } });
    const id = Number(new URL(route.request().url()).searchParams.get("id"));
    const game = games.find((entry) => entry.id === id)!;
    return route.fulfill({
      json: {
        ...game,
        status: "Live",
        description: `Full description for ${game.title}.`,
        minimum_system_requirements: { os: "Windows 11", memory: "16 GB" },
        screenshots: [{ id: 1, image: "http://localhost:4173/favicon.svg" }],
      },
    });
  });
}

test("shows the catalogue and searches it", async ({ page }) => {
  await mockApi(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Alpha Strike" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Beta Realms" })).toBeVisible();

  const search = page.getByRole("searchbox").or(page.getByLabel(/Search games by title/)).first();
  await search.fill("tactics");
  await expect(page.getByRole("heading", { name: "Gamma Tactics" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Alpha Strike" })).toBeHidden();
});

test("opens details with real screenshots and requirements, and closes with Escape", async ({ page }) => {
  await mockApi(page);
  await page.goto("/");
  await page.getByRole("button", { name: /Details/ }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("Full description for Alpha Strike.")).toBeVisible();
  await expect(dialog.getByText("Windows 11")).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Show screenshot 1" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("keeps core information and offers retry when the details request fails", async ({ page }) => {
  await mockApi(page, { detailStatus: 503 });
  await page.goto("/");
  await page.getByRole("button", { name: /Details/ }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("alert")).toContainText("temporarily unavailable");
  await expect(dialog.getByText("Fast shooter")).toBeVisible();
  await expect(dialog.getByRole("button", { name: /Retry/ })).toBeVisible();
});

test("saved games persist across reloads", async ({ page }) => {
  await mockApi(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Save Alpha Strike" }).click();
  await expect(page.getByRole("button", { name: /Saved \(1\)/ })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: /Saved \(1\)/ })).toBeVisible();
  await page.getByRole("button", { name: /Saved \(1\)/ }).click();
  await expect(page.getByRole("heading", { name: "Alpha Strike" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Beta Realms" })).toBeHidden();
});

test("shows an error state with retry when the catalogue fails", async ({ page }) => {
  await page.route("**/api/games", (route) => route.fulfill({ status: 502, json: { message: "Could not reach the game catalogue." } }));
  await page.goto("/");
  await expect(page.getByText("Could not load the game catalogue")).toBeVisible();
  await page.unroute("**/api/games");
  await mockApi(page);
  await page.getByRole("button", { name: /Retry/ }).click();
  await expect(page.getByRole("heading", { name: "Alpha Strike" })).toBeVisible();
});
