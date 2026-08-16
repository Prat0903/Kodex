import express from "express";
import path from "path";
import { fileURLToPath } from "url";

let __dirname = path.dirname(fileURLToPath(import.meta.url));
console.log("Current directory", __dirname);

let app = express();

app.use(express.static(path.join(__dirname, "..", "public")));
console.log(path.join(__dirname, "..", "public"));

app.get("/", (req, res) => {
  return res.send("ok");
});

export default app;
