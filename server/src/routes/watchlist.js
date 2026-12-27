import { Router } from "express";
import requireAuth from "../middleware/auth.js";
import {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
} from "../controllers/watchlistController.js";

const router = Router();

router.use(requireAuth); // every route below needs a login

router.get("/", getWatchlist);
router.post("/", addToWatchlist);
router.delete("/:tmdbId", removeFromWatchlist);

export default router;