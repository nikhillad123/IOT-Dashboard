import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js"
import { getCurrentUser, updateCurrentUser } from "../controllers/user.controller.js";

const router = Router();
router.get("/me", authMiddleware, getCurrentUser);
router.patch("/update", authMiddleware, updateCurrentUser);

export default router;