const UserModel = require("../models/user.model");
let bcrypt = require("bcrypt");
const { generateRawToken } = require("../utils/token");
const emailTemp = require("../utils/emailTemplate");
const sendEmail = require("../config/mail");

let registerService = async (data) => {
  let { name, email, password } = data;

  if (!name || !email || !password) throw new Error("All fields are required");

  let isExist = await UserModel.findOne({ email });

  if (isExist) throw new Error("User is already registered");

  let hashedPassword = await bcrypt.hash(password, 10);

  let newUser = await UserModel.create({
    name,
    email,
    password: hashedPassword,
  });

  return newUser;
};
let loginService = async (data) => {
  let { email, password } = data;

  if (!email || !password) throw new Error("All fields are required");

  let isExisted = await UserModel.findOne({ email });

  if (!isExisted) throw new Error("User not found");

  let comparePassword = await bcrypt.compare(password, isExisted.password);

  if (!comparePassword) throw new Error("Invalid credentials");

  return isExisted;
};

let forgetPasswordService = async ({ email }) => {
  if (!email) throw new Error("Email is required");

  let isExist = await UserModel.findOne({ email });

  if (!isExist) throw new Error("User not found");

  let rawToken = generateRawToken(isExist._id);

  let resetLink = `http://localhost:3000/api/auth/reset-password/${rawToken}`;

  let mailFormat = emailTemp(isExist.name, resetLink);

  await sendEmail(isExist.email, "For Reset Password", mailFormat);

  return null;
};

let updatePasswordService = async ({ password, confirmPassword }, userId) => {
  if (!password || !confirmPassword)
    throw new Error("Password and confirmation are required");

  if (password !== confirmPassword) throw new Error("Passwords do not match");

  let hashedPass = await bcrypt.hash(password, 10);

  let updatedUser = await UserModel.findByIdAndUpdate(
    userId,
    { password: hashedPass },
    { new: true },
  );

  return updatedUser;
};

module.exports = {
  registerService,
  loginService,
  forgetPasswordService,
  updatePasswordService,
};
