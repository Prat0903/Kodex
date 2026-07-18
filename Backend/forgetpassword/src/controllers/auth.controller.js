const UserModel = require("../models/user.model");
const {
  registerService,
  loginService,
  forgetPasswordService,
} = require("../services/auth.service");
const { generateToken } = require("../utils/token");
let jwt = require("jsonwebtoken");
let bcrypt = require("bcrypt");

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

  if (!decode)
    return res.status(401).json({
      message: "Unauthorized user",
    });

  let user = await UserModel.findById(decode.id);

  res.render("update.ejs", { userId: user._id });
};

let updatePasswordController = async (req, res) => {
  try {
    let { password, confirmPassword } = req.body;
    let userId = req.params.userId;

    if (!password || !confirmPassword) {
      return res.status(400).json({
        message: "Password and confirmation are required",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Passwords do not match",
      });
    }

    let hashedPass = await bcrypt.hash(password, 10);

    let updatedUser = await UserModel.findByIdAndUpdate(
      userId,
      { password: hashedPass },
      { new: true },
    );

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

module.exports = {
  regsiterController,
  loginController,
  forgetPasswordController,
  resetPasswordController,
  updatePasswordController,
};
