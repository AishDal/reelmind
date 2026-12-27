import WatchlistItem from "../models/WatchlistItem.js";

export async function getWatchlist(req, res) {
  try {
    const items = await WatchlistItem.find({ userId: req.userId }).sort({ addedAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
}

export async function addToWatchlist(req, res) {
  try {
    const { tmdbId, title, posterPath } = req.body;
    if (!tmdbId || !title) {
      return res.status(400).json({ message: "tmdbId and title are required" });
    }
    const item = await WatchlistItem.create({
      userId: req.userId,
      tmdbId,
      title,
      posterPath,
    });
    res.status(201).json(item);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Already in your list" });
    }
    res.status(500).json({ message: "Something went wrong" });
  }
}

export async function removeFromWatchlist(req, res) {
  try {
    await WatchlistItem.deleteOne({ userId: req.userId, tmdbId: Number(req.params.tmdbId) });
    res.json({ message: "Removed" });
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
}