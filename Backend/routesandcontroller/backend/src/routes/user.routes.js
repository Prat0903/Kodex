import express from "express";
import { registerUserController } from "../controllers/user.controller.js";
import { getAllUsersController } from "../controllers/user.controller.js";

let router = express.Router();

router.post("/register", registerUserController);

router.get("/", getAllUsersController);

export default router;
