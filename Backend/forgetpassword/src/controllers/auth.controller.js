const UserModel = require("../models/user.model");
const {
  registerService,
  loginService,
  forgetPasswordService,
  updatePasswordService,
} = require("../services/auth.service");
const { generateToken } = require("../utils/token");
let jwt = require("jsonwebtoken");
let bcrypt = require("bcrypt");
const cacheInstance = require("../config/caching");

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
    return res.status(200).json({
      message: "Link sent",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

let resetPasswordController = async (req, res) => {
  let token = req.params.token;

  if (!token)
    return res.status(401).json({
      message: "Unauthorized user",
    });

  let decode = jwt.verify(token, process.env.RAW_SECRET);

  let user = await UserModel.findById(decode.id);

  if (!user)
    return res.status(404).json({
      message: "User not found",
    });

  res.render("update.ejs", { userId: user._id });
};

let updatePasswordController = async (req, res) => {
  try {
    let updatedUser = await updatePasswordService(req.body, req.params.userId);

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "Password updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

let logoutController = async (req, res) => {
  try {
    let token = req.cookies.token;

    if (!token)
      return res.status(404).json({
        message: "Internal server error",
      });

    cacheInstance.set(token, "blacklisted");

    res.clearCookie("token");

    return res.status(200).json({
      message: "User logged out",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  regsiterController,
  loginController,
  forgetPasswordController,
  resetPasswordController,
  updatePasswordController,
  logoutController,
};
