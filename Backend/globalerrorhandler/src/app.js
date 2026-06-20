let express = require("express");
let authRoutes = require("./routes/auth.routes");
const errorMiddleware = require("./middlewares/errorMiddleware");

let app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use(errorMiddleware);

module.exports = app;
