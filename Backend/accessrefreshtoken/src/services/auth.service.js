const UserModel = require("../models/user.model");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");
let jwt = require("jsonwebtoken");

let registerService = async (data) => {
  let { name, email, password, mobile } = data;

  if (!email || !password) throw new Error("All fields are required");

  let existingUser = await UserModel.findOne({ email });

  if (existingUser) throw new Error("User already registered");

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

  return {
    accessToken,
    refreshToken,
    newUser,
  };
};

let loginService = async (data) => {
  let { email, password } = data;

  if (!email || !password) throw new Error("email and password are required");

  let isExisting = await UserModel.findOne({ email });

  if (!isExisting) throw new Error("User not found");

  //   let comparePassword = isExisting.comparePass(password);

  //   if (!comparePassword) throw new Error("Invalid credentials");

  let accessToken = generateAccessToken(isExisting._id);
  let refreshToken = generateRefreshToken(isExisting._id);

  isExisting.refreshToken = refreshToken;
  await isExisting.save();

  return {
    accessToken,
    refreshToken,
    isExisting,
  };
};

let accessTokenService = async (refreshToken) => {
  if (!refreshToken) throw new Error("Unauthorized user");

  let decodeRefreshToken = jwt.verify(
    refreshToken,
    process.env.JWT_SECRET_REFRESH,
  );

  if (!decodeRefreshToken) throw new Error("Unauthorized user");

  let user = await UserModel.findById(decodeRefreshToken.userId);

  if (!user) throw new Error("Unauthorized user");

  if (refreshToken !== user.refreshToken) throw new Error("Unauthorized user");

  let accessToken = generateAccessToken(user._id);

  return {
    accessToken,
  };
};

module.exports = {
  registerService,
  loginService,
  accessTokenService,
};
