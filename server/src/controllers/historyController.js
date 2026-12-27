import HistoryItem from "../models/HistoryItem.js";

export async function getHistory(req, res) {
  try {
    const items = await HistoryItem.find({ userId: req.userId })
      .sort({ lastWatchedAt: -1 })
      .limit(20);
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
}

export async function recordHistory(req, res) {
  try {
    const { tmdbId, title, posterPath } = req.body;
    if (!tmdbId || !title) {
      return res.status(400).json({ message: "tmdbId and title are required" });
    }
    // Update the time if it exists, create it if it does not (upsert)
    const item = await HistoryItem.findOneAndUpdate(
      { userId: req.userId, tmdbId },
      { title, posterPath, lastWatchedAt: new Date() },
      { upsert: true, new: true }
    );
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
}