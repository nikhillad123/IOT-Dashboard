import express from "express";
import cookieParser from "cookie-parser";

import dns from "dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();
app.use(express.json());
app.use(cookieParser());

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import deviceRoutes from "./routes/device.routes.js";

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/devices", deviceRoutes);

export default app;