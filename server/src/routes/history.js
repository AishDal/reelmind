import { Router } from "express";
import requireAuth from "../middleware/auth.js";
import { getHistory, recordHistory } from "../controllers/historyController.js";

const router = Router();

router.use(requireAuth);

router.get("/", getHistory);
router.post("/", recordHistory);

export default router;
