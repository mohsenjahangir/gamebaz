const API_URL = "https://www.freetogame.com/api/game";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ message: "Method not allowed." });
  }

  const id = Number(req.query?.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "A valid game id is required." });
  }

  try {
    const upstream = await fetch(`${API_URL}?id=${id}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(12000),
    });

    if (upstream.status === 404) return res.status(404).json({ message: "Game not found." });
    if (upstream.status === 429) return res.status(429).json({ message: "Too many requests. Please retry shortly." });
    if (!upstream.ok) return res.status(upstream.status).json({ message: "Game details are temporarily unavailable." });

    const game = await upstream.json();
    // FreeToGame answers unknown ids with a status object instead of a 404.
    if (!game || typeof game !== "object" || Array.isArray(game) || game.status === 0 || !game.id) {
      return res.status(404).json({ message: "Game not found." });
    }

    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json(game);
  } catch {
    return res.status(502).json({ message: "Could not reach the game catalogue. Please try again shortly." });
  }
}
