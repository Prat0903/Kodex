const UserModel = require("../models/user.model");
const {
  registerService,
  loginService,
  forgetPasswordService,
} = require("../services/auth.service");
const generateToken = require("../utils/token");

let regsiterController = async (req, res) => {
  try {
    let newUser = await registerService(req.body);

    let token = generateToken(newUser._id);

    res.cookie("token", token);

    return res.status(201).json({
      message: "User registered successfully",
      user: newUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
let loginController = async (req, res) => {
  try {
    let isExisted = await loginService(req.body);

    let token = generateToken(isExisted._id);

    res.cookie("token", token);

    return res.status(200).json({
      message: "User loggedin successfully",
      user: isExisted,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

let forgetPasswordController = async (req, res) => {
  try {
    let result = await forgetPasswordService(req.body);
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

let resetPasswordController = async (req, res) => {
  // let token = req.params.token;

  res.render("update.ejs");
};

module.exports = {
  regsiterController,
  loginController,
  forgetPasswordController,
  resetPasswordController
};
