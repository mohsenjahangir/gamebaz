import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "@/components/ui/provider";
import type { Game } from "@/types/Game";
import GameDetailsDialog from "./GameDetailsDialog";

const game: Game = {
  id: 42,
  name: "Test Arena",
  background_image: "https://example.com/art.jpg",
  genre: "Shooter",
  platform: "PC (Windows)",
  publisher: "Pub Co",
  developer: "Dev Co",
  release_date: "2021-04-01",
  game_url: "https://example.com/play",
  short_description: "Short blurb",
};

const detailPayload = {
  id: 42,
  title: "Test Arena",
  status: "Live",
  description: "A much longer description of the game.",
  game_url: "https://example.com/play",
  minimum_system_requirements: { os: "Windows 10", memory: "8 GB" },
  screenshots: [{ id: 1, image: "https://example.com/s1.jpg" }],
};

function setup(overrides: Partial<React.ComponentProps<typeof GameDetailsDialog>> = {}) {
  const props = { game, isFavorite: false, isQueued: false, onToggleFavorite: vi.fn(), onToggleQueue: vi.fn(), onClose: vi.fn(), ...overrides };
  render(<Provider><GameDetailsDialog {...props} /></Provider>);
  return props;
}

afterEach(() => vi.unstubAllGlobals());

describe("GameDetailsDialog", () => {
  it("shows catalogue facts immediately, then loads real details", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => detailPayload }));
    setup();
    expect(screen.getByRole("dialog", { name: "Test Arena" })).toBeInTheDocument();
    expect(screen.getByText("Short blurb")).toBeInTheDocument();
    expect(await screen.findByText("A much longer description of the game.")).toBeInTheDocument();
    expect(screen.getByText("Minimum system requirements")).toBeInTheDocument();
    expect(screen.getByText("Windows 10")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Show screenshot 1" })).toBeInTheDocument();
  });

  it("keeps the core info and offers a retry when details fail to load", async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({ ok: false, status: 503, json: async () => ({}) })
      .mockResolvedValueOnce({ ok: true, status: 200, json: async () => detailPayload });
    vi.stubGlobal("fetch", fetchMock);
    setup();
    expect(await screen.findByRole("alert")).toHaveTextContent("temporarily unavailable");
    expect(screen.getByText("Short blurb")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Retry/ }));
    expect(await screen.findByText("Minimum system requirements")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("closes on Escape and wires the save/queue buttons", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => detailPayload }));
    const props = setup();
    await userEvent.click(screen.getByRole("button", { name: /Save game/ }));
    expect(props.onToggleFavorite).toHaveBeenCalledWith(42);
    await userEvent.click(screen.getByRole("button", { name: /Add to queue/ }));
    expect(props.onToggleQueue).toHaveBeenCalledWith(42);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(props.onClose).toHaveBeenCalled());
  });
});
