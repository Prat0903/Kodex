const UserModel = require("../models/user.model");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");
let jwt = require("jsonwebtoken");

let registerController = async (req, res) => {
  try {
    let { name, email, password, mobile } = req.body;

    if (!email || !password)
      return res.status(400).json({
        message: "email and password are required",
      });

    let existingUser = await UserModel.findOne({ email });

    if (existingUser)
      return res.status(409).json({
        message: "User is already registered",
      });

    let newUser = await UserModel.create({
      name,
      email,
      password,
      mobile,
    });

    let accessToken = generateAccessToken(newUser._id);
    let refreshToken = generateRefreshToken(newUser._id);

    newUser.refreshToken = refreshToken;
    await newUser.save();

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
    let { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({
        message: "email and password are required",
      });

    let isExisting = await UserModel.findOne({ email });

    if (!isExisting)
      return res.status(404).json({
        message: "User not found",
      });

    // let comparePassword = isExisting.comparePass(password);

    // if (!comparePassword)
    //   return res.status(401).json({
    //     message: "Invalid credentials",
    //   });

    let accessToken = generateAccessToken(isExisting._id);
    let refreshToken = generateRefreshToken(isExisting._id);

    isExisting.refreshToken = refreshToken;
    await isExisting.save();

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
    let refreshToken = req.cookies.refreshToken;

    if (!refreshToken)
      return res.status(404).json({
        message: "Unauthorized user",
      });

    let decodeRefreshToken = jwt.verify(
      refreshToken,
      process.env.JWT_SECRET_REFRESH,
    );

    if (!decodeRefreshToken)
      return res.status(401).json({
        message: "Unauthorized user",
      });

    let user = await UserModel.findById(decodeRefreshToken.userId);

    if (!user)
      return res.status(401).json({
        message: "Unauthorized user",
      });

    if (refreshToken !== user.refreshToken)
      return res.status(401).json({
        message: "Unauthorized user",
      });

    let accessToken = generateAccessToken(user._id);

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
