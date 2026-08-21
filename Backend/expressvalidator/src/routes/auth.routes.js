import { Router } from "express";

let authRouter = Router();

authRouter.post("/register", registerController);

export default authRouter;
