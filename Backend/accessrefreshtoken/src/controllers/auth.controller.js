const UserModel = require("../models/user.model");
const {
  registerService,
  loginService,
  accessTokenService,
} = require("../services/auth.service");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");
let jwt = require("jsonwebtoken");

let registerController = async (req, res) => {
  try {
    let { accessToken, refreshToken, newUser } = await registerService(
      req.body,
    );

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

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
    let { accessToken, refreshToken, isExisting } = await loginService(
      req.body,
    );

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000,
    });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "User loggedin successfully",
      user: isExisting,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

let getAccessTokenController = async (req, res) => {
  try {
    let { refreshToken } = await accessTokenService(req.cookies.refreshToken);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
    });

    return res.status(200).json({
      message: "accessToken generated successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  registerController,
  loginController,
  getAccessTokenController,
};
