let express = require("express");
let cors = require("cors");

let listRoutes = require("./routes/list.routes");

let app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use("/api/list", listRoutes);

module.exports = app;
