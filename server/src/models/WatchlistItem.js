import mongoose from "mongoose";

const watchlistSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tmdbId: { type: Number, required: true },
  title: { type: String, required: true },
  posterPath: { type: String },
  addedAt: { type: Date, default: Date.now },
});

// One movie can be saved only once per user
watchlistSchema.index({ userId: 1, tmdbId: 1 }, { unique: true });

export default mongoose.model("WatchlistItem", watchlistSchema);