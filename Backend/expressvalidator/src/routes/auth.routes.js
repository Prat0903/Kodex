import { Router } from "express";
import registerController from "../controllers/auth.controller.js";
import { registerValidationRules } from "../validation/auth.validator.js";

let authRouter = Router();

authRouter.post("/register", registerValidationRules, registerController);

export default authRouter;
