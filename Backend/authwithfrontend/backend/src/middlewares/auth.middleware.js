let jwt = require("jsonwebtoken");
const UserModel = require("../models/user.model");

let authMiddlware = async (req, res, next) => {
  try {
    let token = req.cookies.token;

    if (!token)
      return res.status(401).json({
        message: "Unauthorized user",
      });

    let decode = await jwt.verify(token, process.env.JWT_SECRET);

    if (!decode)
      return res.status(401).json({
        message: "Unauthorized user",
      });

    let user = await UserModel.findById(decode.id);
    req.user = user;

    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error in middleware",
    });
  }
};

module.exports = { authMiddlware };
