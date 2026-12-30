import { suggestMovies, explainMovie, describeTaste } from "../services/groq.js";
import WatchlistItem from "../models/WatchlistItem.js";
import { tmdbGet } from "../services/tmdb.js";

// Look up one title on TMDB. Retry once if the connection drops. Never throw.
async function findOnTmdb(title, year) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      let data = await tmdbGet("/search/movie", { query: title, year });
      if (!data.results?.length) {
        data = await tmdbGet("/search/movie", { query: title }); // retry without year
      }
      return data.results?.[0] || null;
    } catch (err) {
      if (attempt === 1) return null; // give up on this one title only
    }
  }
  return null;
}

export async function recommend(req, res) {
  try {
    const prompt = (req.body.prompt || "").trim();
    if (!prompt) {
      return res.status(400).json({ message: "Please type what you want to watch" });
    }
    if (prompt.length > 300) {
      return res.status(400).json({ message: "Request is too long (max 300 characters)" });
    }

    // 1. Ask the AI for titles
    const suggestions = await suggestMovies(prompt);

    // 2. Check each title on TMDB, so only real movies get through
        const found = await Promise.all(
      suggestions.map(({ title, year }) => (title ? findOnTmdb(title, year) : null))
    );

    // 3. Remove misses and duplicates
    const seen = new Set();
    const movies = found.filter((m) => {
      if (!m || seen.has(m.id)) return false;
      seen.add(m.id);
      return true;
    });

    res.json(movies);
  } catch (err) {
    console.error("AI recommend failed:", err.message);
console.error("URL:", err.config?.url);
console.error("Reply:", JSON.stringify(err.response?.data));
    res.status(502).json({ message: "The AI could not answer right now. Try again." });
  }
}
export async function explain(req, res) {
  try {
    const movieId = Number(req.body.movieId);
    if (!Number.isInteger(movieId) || movieId <= 0) {
      return res.status(400).json({ message: "A valid movieId is required" });
    }

    // Get the movie details and the user's last 5 saved movies at the same time
    const [movie, recent] = await Promise.all([
      tmdbGet(`/movie/${movieId}`),
      WatchlistItem.find({ userId: req.userId }).sort({ addedAt: -1 }).limit(5),
    ]);

    const reason = await explainMovie({
      likedTitles: recent.map((i) => i.title),
      title: movie.title,
      overview: movie.overview || "No description available.",
    });

    res.json({ reason });
  } catch (err) {
    console.error("AI explain failed:", err.message);
    console.error("URL:", err.config?.url);
    console.error("Reply:", JSON.stringify(err.response?.data));
    res.status(502).json({ message: "The AI could not answer right now. Try again." });
  }
}

export async function taste(req, res) {
  try {
    const { topGenres, decades, avgRuntime, avgRating, titles } = req.body;
    if (!Array.isArray(topGenres) || topGenres.length === 0) {
      return res.status(400).json({ message: "Not enough data to describe your taste yet" });
    }

    // Keep only the fields we expect, and keep them small
    const stats = {
      topGenres: topGenres.slice(0, 5),
      decades: Array.isArray(decades) ? decades.slice(0, 10) : [],
      avgRuntime,
      avgRating,
      titles: Array.isArray(titles) ? titles.slice(0, 15).map(String) : [],
    };

    res.json(await describeTaste(stats));
  } catch (err) {
    console.error("AI taste failed:", err.message);
    console.error("Reply:", JSON.stringify(err.response?.data));
    res.status(502).json({ message: "The AI could not answer right now. Try again." });
  }
}