import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import requireAuth from "../middleware/auth.js";
import { recommend, explain, taste } from "../controllers/aiController.js";

const router = Router();

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  message: { message: "Too many requests. Wait a minute and try again." },
});

router.use(requireAuth, aiLimiter);

router.post("/recommend", recommend);
router.post("/explain", explain);
router.post("/taste", taste);

export default router;