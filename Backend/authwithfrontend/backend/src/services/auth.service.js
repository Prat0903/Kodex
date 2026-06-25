const UserModel = require("../models/user.model");
let bcrypt = require("bcrypt");
let jwt = require("jsonwebtoken");

let registerService = async (data) => {
  let { name, email, password } = data;

  if (!name || !email || !password) throw new Error("All fields are required");

  let isExisting = await UserModel.findOne({ email });

  if (isExisting) throw new Error("User is already registered");

  let hashedPass = await bcrypt.hash(password, 10);

  let newUser = await UserModel.create({
    name,
    email,
    password: hashedPass,
  });

  let token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  return { newUser, token };
};

let loginService = async (data) => {
  let { email, password } = data;

  if (!email || !password) throw new Error("All fields are required");

  let isExisting = await UserModel.findOne({ email });

  if (!isExisting) throw new Error("User not found");

  let comparePass = await bcrypt.compare(password, isExisting.password);

  if (!comparePass) throw new Error("Invalid credentials");

  let token = jwt.sign({ id: isExisting._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  return { isExisting, token };
};

module.exports = {
  registerService,
  loginService,
};
