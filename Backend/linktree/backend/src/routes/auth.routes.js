import { Router } from "express";
import {
  loginValidation,
  registerValidation,
} from "../validators/auth.validator.js";
import validateRequest from "../middlewares/validateRequest.js";
import { loginUser, registerUser } from "../controllers/auth.controller.js";

let router = Router();

router.post("/register", registerValidation, validateRequest, registerUser);
router.post("/login", loginValidation, validateRequest, loginUser);

export default router;
