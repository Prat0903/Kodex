import jwt from "jsonwebtoken";
import config from "../config/config.js";

export const generateToken = (userId) => {
  if (!config.JWT_SECRET) {
    throw new Error("JWT secret is not configured");
  }
  return jwt.sign({ id: userId }, config.JWT_SECRET, { expiresIn: "1h" });
};
