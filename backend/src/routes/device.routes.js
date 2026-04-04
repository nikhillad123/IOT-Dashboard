import { Router } from "express";
import { createDevice, getDevices, updateDevice, deleteDevice, updateDeviceStatus, simulateDevice } from "../controllers/device.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { roleMiddleware } from "../middlewares/role.middlware.js";

const router = Router();
router.post("/", authMiddleware, roleMiddleware(["admin", "operator"]), createDevice);
router.get("/", authMiddleware, getDevices);
router.patch("/:id", authMiddleware, roleMiddleware(["admin", "operator"]), updateDevice);
router.delete("/:id", authMiddleware, roleMiddleware(["admin"]), deleteDevice);
router.patch("/:id/status", authMiddleware, roleMiddleware(["admin", "operator"]), updateDeviceStatus);
router.get("/simulate", authMiddleware, simulateDevice);

export default router;