let express = require("express");
let cookieParser = require("cookie-parser");

let app = express();
let authRoutes = require("./routes/auth.route");

app.use(express.json());
app.use(cookieParser());

app.use("/", (req, res) => {
  return res.render("index.ejs");
});
app.use("/api/auth", authRoutes);

module.exports = app;
