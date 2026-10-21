import { Router } from "express";
import {
  loginValidation,
  registerValidation,
} from "../validators/auth.validator.js";
import validateRequest from "../middlewares/validateRequest.js";
import { loginUser, logoutUser, registerUser } from "../controllers/auth.controller.js";

let router = Router();

router.post("/register", registerValidation, validateRequest, registerUser);
router.post("/login", loginValidation, validateRequest, loginUser);
router.get('/logout', logoutUser)

export default router;
