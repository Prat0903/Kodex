import express from "express";
import indexRoutes from "./routes/index.routes.js";

let app = express();

app.use(express.json());

app.get("/", (req, res) => {
  return res.send("Ok");
});

app.use("/api", indexRoutes);

export default app;
