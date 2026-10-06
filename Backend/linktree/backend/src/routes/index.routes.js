import { Router } from "express";
import authRoutes from "./auth.routes.js";
import linkRoutes from "./link.routes.js";

let router = Router();

router.use("/auth", authRoutes);
router.use("/links", linkRoutes);

export default router;
