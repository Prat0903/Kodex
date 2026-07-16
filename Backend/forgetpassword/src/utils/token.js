let jwt = require("jsonwebtoken");

let generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
};

let generateRawToken = (usesId) => {
  return jwt.sign({ userId }, process.env.RAW_SECRET, { expiresIn: "15m" });
};

module.exports = { generateToken, generateRawToken };
