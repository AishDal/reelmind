import WatchlistItem from "../models/WatchlistItem.js";
import HistoryItem from "../models/HistoryItem.js";
import { tmdbGet } from "../services/tmdb.js";

// Fetch full details for each movie id. A failed lookup is skipped, not fatal.
async function loadDetails(ids) {
  const results = await Promise.all(
    ids.map(async (id) => {
      try {
        return await tmdbGet(`/movie/${id}`);
      } catch {
        return null;
      }
    })
  );
  return results.filter(Boolean);
}

function countBy(items, getKeys) {
  const counts = {};
  items.forEach((item) => {
    getKeys(item).forEach((key) => {
      counts[key] = (counts[key] || 0) + 1;
    });
  });
  return counts;
}

export async function getTaste(req, res) {
  try {
    const [saved, watched] = await Promise.all([
      WatchlistItem.find({ userId: req.userId }).sort({ addedAt: -1 }).limit(30),
      HistoryItem.find({ userId: req.userId }).sort({ lastWatchedAt: -1 }).limit(30),
    ]);

    const ids = [...new Set([...saved, ...watched].map((i) => i.tmdbId))];
    if (ids.length === 0) return res.json({ count: 0 });

    const movies = await loadDetails(ids);

    const genreCounts = countBy(movies, (m) => (m.genres || []).map((g) => g.name));
    const topGenres = Object.entries(genreCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    const decadeCounts = countBy(movies, (m) => {
      const year = Number(m.release_date?.slice(0, 4));
      return year ? [`${Math.floor(year / 10) * 10}s`] : [];
    });
    const decades = Object.entries(decadeCounts)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([decade, count]) => ({ decade, count }));

    const runtimes = movies.map((m) => m.runtime).filter((r) => r > 0);
    const ratings = movies.map((m) => m.vote_average).filter(Boolean);
    const average = (list) => list.reduce((a, b) => a + b, 0) / list.length;

    res.json({
      count: movies.length,
      topGenres,
      decades,
      avgRuntime: runtimes.length ? Math.round(average(runtimes)) : null,
      avgRating: ratings.length ? Number(average(ratings).toFixed(1)) : null,
      titles: movies.map((m) => m.title),
    });
  } catch (err) {
    console.error("Taste failed:", err.message);
    res.status(500).json({ message: "Something went wrong" });
  }
}