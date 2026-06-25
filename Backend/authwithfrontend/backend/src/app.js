let express = require("express");
let cookieParser = require("cookie-parser");
let cors = require("cors");

let authRoutes = require("./routes/auth.routes");
let postRoutes = require("./routes/post.routes");

let app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api/auth", authRoutes);
app.use("/api/post", postRoutes);

module.exports = app;
