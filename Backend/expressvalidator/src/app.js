import express from "express";

let app = express();

app.get("/", (req, res) => {
  return res.send("Ok");
});

export default app;
