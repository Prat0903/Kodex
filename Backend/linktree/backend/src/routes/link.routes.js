import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import {
  createLink,
  getLinksByUser,
  incrementLinkClick,
} from "../controllers/links.controller.js";

let router = Router();

router.post("/", authMiddleware, createLink);
router.get("/:username", getLinksByUser);
router.patch("/:linkId/click", incrementLinkClick);

export default router;
