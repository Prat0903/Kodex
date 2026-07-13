const UserModel = require("../models/user.model");
let bcrypt = require("bcrypt");

let registerService = async (data) => {
  try {
    let { name, email, password } = data;

    if (!name || !email || !password)
      throw new Error("All fields are required");

    let isExist = await UserModel.findOne({ email });

    if (isExist) throw new Error("User is already registered");

    let hashedPassword = await bcrypt.hash(password, 10);

    let newUser = await UserModel.create({
      name,
      email,
      password: hashedPassword,
    });

    return newUser;
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
let loginService = async (data) => {
  try {
    let { email, password } = data;

    if (!email || !password) throw new Error("All fields are required");

    let isExisted = await UserModel.findOne({ email });

    if (!isExisted) throw new Error("User not found");

    let comparePassword = await bcrypt.compare(password, isExisted.password);

    if (!comparePassword) throw new Error("Invalid credentials");

    return isExisted;
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  registerService,
  loginService,
};
