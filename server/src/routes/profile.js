import { Router } from "express";
import requireAuth from "../middleware/auth.js";
import { getTaste } from "../controllers/profileController.js";

const router = Router();

router.get("/taste", requireAuth, getTaste);

export default router;