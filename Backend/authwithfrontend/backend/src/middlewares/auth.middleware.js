let jwt = require("jsonwebtoken");

let authMiddlware = async (req, res, next) => {
  try {
    let token = res.cookies.token;
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error in middleware",
    });
  }
};

module.exports = { authMiddlware };
