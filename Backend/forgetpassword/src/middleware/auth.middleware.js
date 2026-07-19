let jwt = require("jsonwebtoken");
const UserModel = require("../models/user.model");
const cacheInstance = require("../config/caching");

let authMiddleware = async (req, res, next) => {
  try {
    let token = req.cookies.token;

    if (!token)
      return res.status(401).json({
        message: "Unauthorized user",
      });

    let isBlacklisted = await cacheInstance.get(token);

    if (isBlacklisted)
      return res.status(401).json({
        message: "User unauthorized",
      });

    let decoded = jwt.verify(token, process.env.JWT_SECRET);

    let user = await UserModel.findById(decoded.id);

    if (!user)
      return res.status(404).json({
        message: "User not found",
      });

    req.user = user;

    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = authMiddleware;
