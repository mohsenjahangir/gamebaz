import { z } from "zod";

const text = z.string().nullish().transform((value) => value?.trim() || null);

const requirements = z
  .object({ os: text, processor: text, memory: text, graphics: text, storage: text })
  .partial()
  .nullish();

const gameDetailsSchema = z.object({
  id: z.number(),
  title: z.string(),
  thumbnail: z.string().nullish(),
  status: text,
  short_description: text,
  description: text,
  game_url: z.string(),
  genre: text,
  platform: text,
  publisher: text,
  developer: text,
  release_date: text,
  freetogame_profile_url: z.string().nullish(),
  minimum_system_requirements: requirements,
  screenshots: z.array(z.object({ id: z.number(), image: z.string() })).nullish(),
});

export type GameDetails = {
  id: number;
  title: string;
  status: string | null;
  description: string | null;
  genre: string | null;
  platform: string | null;
  publisher: string | null;
  developer: string | null;
  releaseDate: string | null;
  gameUrl: string;
  profileUrl: string | null;
  screenshots: { id: number; image: string }[];
  requirements: { label: string; value: string }[];
};

const REQUIREMENT_LABELS = [
  ["os", "OS"],
  ["processor", "Processor"],
  ["memory", "Memory"],
  ["graphics", "Graphics"],
  ["storage", "Storage"],
] as const;

/** Validates an untrusted FreeToGame detail payload. Throws if the shape is unusable. */
export function parseGameDetails(payload: unknown): GameDetails {
  const raw = gameDetailsSchema.parse(payload);
  const requirementData = raw.minimum_system_requirements ?? {};
  return {
    id: raw.id,
    title: raw.title,
    status: raw.status,
    description: raw.description,
    genre: raw.genre,
    platform: raw.platform,
    publisher: raw.publisher,
    developer: raw.developer,
    releaseDate: raw.release_date,
    gameUrl: raw.game_url,
    profileUrl: raw.freetogame_profile_url ?? null,
    screenshots: raw.screenshots ?? [],
    requirements: REQUIREMENT_LABELS.flatMap(([key, label]) => {
      const value = requirementData[key];
      return value ? [{ label, value }] : [];
    }),
  };
}

export type GameDetailsErrorKind = "not-found" | "rate-limited" | "unavailable" | "invalid";

export class GameDetailsError extends Error {
  readonly kind: GameDetailsErrorKind;

  constructor(message: string, kind: GameDetailsErrorKind) {
    super(message);
    this.name = "GameDetailsError";
    this.kind = kind;
  }
}

export async function fetchGameDetails(id: number, signal?: AbortSignal): Promise<GameDetails> {
  const response = await fetch(`/api/game?id=${encodeURIComponent(String(id))}`, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (response.status === 404) throw new GameDetailsError("This game could not be found.", "not-found");
  if (response.status === 429)
    throw new GameDetailsError("Too many requests right now. Wait a moment and try again.", "rate-limited");
  if (!response.ok) throw new GameDetailsError("Game details are temporarily unavailable.", "unavailable");
  try {
    return parseGameDetails(await response.json());
  } catch {
    throw new GameDetailsError("The game service returned unexpected data.", "invalid");
  }
}
