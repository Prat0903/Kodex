import jwt from "jsonwebtoken";
import config from "../config/config.js";

let authMiddleware = (req, res, next) => {
  let token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "No token provided",
    });
  }

  try {
    let decoded = jwt.verify(token, config.JWT_SECRET);
    console.log("decoded -->", decoded);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      message: "Invalid token",
    });
  }
};

export default authMiddleware;
