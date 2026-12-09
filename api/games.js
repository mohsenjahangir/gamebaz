const API_URL = "https://www.freetogame.com/api/games";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ message: "Method not allowed." });
  }

  try {
    const upstream = await fetch(API_URL, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(12000),
    });

    if (!upstream.ok) {
      return res.status(upstream.status).json({
        message: "The game catalogue is temporarily unavailable. Please try again shortly.",
      });
    }

    const games = await upstream.json();
    if (!Array.isArray(games)) {
      return res.status(502).json({ message: "The game service returned an unexpected response." });
    }

    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.status(200).json(games);
  } catch {
    return res.status(502).json({
      message: "Could not reach the game catalogue. Please try again shortly.",
    });
  }
}
