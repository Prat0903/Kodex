let express = require("express");
let cookieParser = require("cookie-parser");

let app = express();
let authRoutes = require("./routes/auth.route");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  return res.render("index.ejs");
});

module.exports = app;
