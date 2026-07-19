let express = require("express");
let cookieParser = require("cookie-parser");

let app = express();
let authRoutes = require("./routes/auth.route");
const cacheInstance = require("./config/caching");
const authMiddleware = require("./middleware/auth.middleware");

cacheInstance.on("connect", () => {
  console.log("Redis connected");
});

cacheInstance.on("error", (error) => {
  console.log("Error in Redis", error);
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  return res.render("index.ejs");
});

app.get("/main", authMiddleware, (req, res) => {
  return res.send("This is the main page that needs to be protected");
});

module.exports = app;
