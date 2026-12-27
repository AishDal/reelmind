import mongoose from "mongoose";

const historySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tmdbId: { type: Number, required: true },
  title: { type: String, required: true },
  posterPath: { type: String },
  lastWatchedAt: { type: Date, default: Date.now },
});

// One row per user per movie. Watching again only updates the time.
historySchema.index({ userId: 1, tmdbId: 1 }, { unique: true });

export default mongoose.model("HistoryItem", historySchema);