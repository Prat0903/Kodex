let express = require("express");
let cors = require("cors");

let fileRoutes = require("./routes/file.route");

let app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use("/api/file", fileRoutes);

module.exports = app;
