import express from "express";
import UserModel from "./models/user.model.js";
import cors from "cors";
import userRoutes from "./routes/user.routes.js";

let app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.use("/users", userRoutes);

export default app;
