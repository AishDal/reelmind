import { Router } from "express";
import { tmdbGet } from "../services/tmdb.js";

const router = Router();
const wrap = (fn) => (req, res, next) => fn(req, res).catch(next);

router.get("/trending", wrap(async (req, res) => {
  res.json(await tmdbGet("/trending/movie/week"));
}));

router.get("/top-rated", wrap(async (req, res) => {
  res.json(await tmdbGet("/movie/top_rated"));
}));

router.get("/genre/:id", wrap(async (req, res) => {
  res.json(await tmdbGet("/discover/movie", { with_genres: req.params.id }));
}));

router.get("/search", wrap(async (req, res) => {
  const q = (req.query.q || "").trim();
  if (!q) return res.json({ results: [] });
  res.json(await tmdbGet("/search/movie", { query: q }));
}));

// keep this LAST
router.get("/:id", wrap(async (req, res) => {
  res.json(await tmdbGet(`/movie/${req.params.id}`, { append_to_response: "videos" }));
}));

export default router;