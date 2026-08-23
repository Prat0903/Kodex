import { Router } from "express";
import authRouter from "./auth.routes.js";

let router = Router();

router.use("/auth", authRouter);

export default router;
