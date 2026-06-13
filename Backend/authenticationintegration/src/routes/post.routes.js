let express = require("express");
let jwt = require("jsonwebtoken");
const UserModel = require("../models/user.model");

let router = express.Router();

router.get(
  "/",
  async (req, res, next) => {
    let token = req.cookies.token;

    if (!token)
      return res.status(404).json({
        message: "token not found",
      });

    let decodeToken = jwt.verify(token, process.env.JWT_SECRET);

    if (!decodeToken)
      return res.status(401).json({
        message: "Unauthorized",
      });

    console.log("decoded token ->", decodeToken);

    let user = await UserModel.findById(decodeToken.id);

    if (!user)
      return res.status(401).json({
        message: "Unauthorized",
      });

    next();
  },
  (req, res) => {
    return res.send("post route is working");
  },
);

module.exports = router;
