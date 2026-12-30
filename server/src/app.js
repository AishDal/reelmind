import profileRoutes from "./routes/profile.js";
import aiRoutes from "./routes/ai.js";
import historyRoutes from "./routes/history.js";
import watchlistRoutes from "./routes/watchlist.js";
import authRoutes from "./routes/auth.js";
import express from "express";
import cors from "cors";
import movieRoutes from "./routes/movies.js";

const app = express();
app.set("trust proxy", 1);
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173").split(",");
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/movies", movieRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/watchlist", watchlistRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/profile", profileRoutes);
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.response?.status || 500).json({ message: "Something went wrong" });
});

export default app;