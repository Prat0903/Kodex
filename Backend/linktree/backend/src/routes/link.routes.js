import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import { createLink } from "../controllers/links.controller.js";

let router = Router();

router.post("/", authMiddleware, createLink);

export default router;
