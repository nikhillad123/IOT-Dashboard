import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { roleMiddleware } from "../middlewares/role.middlware.js";
import { getCurrentUser, updateCurrentUser, getAllUsers, deleteUser, updateUserRole } from "../controllers/user.controller.js";

const router = Router();
router.get("/me", authMiddleware, getCurrentUser);
router.patch("/update", authMiddleware, updateCurrentUser);
router.get("/", authMiddleware, roleMiddleware(["admin"]), getAllUsers);
router.delete("/:id", authMiddleware, roleMiddleware(["admin"]), deleteUser);
router.patch("/:id/role", authMiddleware, updateUserRole);

export default router;