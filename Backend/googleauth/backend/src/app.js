require("dotenv").config();

let express = require("express");
let passport = require("passport");
let cookieParser = require("cookie-parser");
let cors = require("cors");
var GoogleStrategy = require("passport-google-oauth20").Strategy;

let authRoutes = require("./routes/auth.routes");
const UserModel = require("./models/user.model");

let app = express();

app.use(express.json());
app.use(passport.initialize());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, cb) => {
      let name = profile.name.givenName;
      let email = profile.emails[0].value;

      console.log("profile", profile);

      let isExisted = await UserModel.findOne({ email });

      if (isExisted) {
        return cb(null, isExisted);
      }

      let newUser = await UserModel.create({
        name,
        email,
        provider: "google",
        provider_id: profile.id,
      });

      return cb(null, newUser);
    },
  ),
);

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  return res.send("Google Auth not working");
});

module.exports = app;
