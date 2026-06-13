const UserModel = require("../models/user.model");

let registerUserController = async (req, res) => {
  try {
    let { name, email, password, mobile } = req.body;

    if (!email || !password)
      return res.status(400).json({
        message: "email and password are required",
      });

    let isExisted = await UserModel.findOne({ email });

    if (isExisted)
      return res.status(409).json({
        message: "This email is already registered",
      });

    let newUser = await UserModel.create({
      name,
      email,
      password,
      mobile,
    });

    let token = newUser.generateJWT();

    res.cookie("myToken", token);

    return res.status(201).json({
      message: "User created successfully",
      user: newUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

let loginUserController = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({
        message: "email and password are required",
      });

    let isExisted = await UserModel.findOne({ email });

    if (!isExisted)
      return res.status(404).json({
        message: "User not found",
      });

    let comparePassword = isExisted.comparePass(password);

    if (!comparePassword)
      return res.status(401).json({
        message: "Invalid credentials",
      });

    let token = isExisted.generateJWT();

    res.cookie("myToken", token);

    return res.status(200).json({
      message: "User logged in successfully",
      user: isExisted,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  registerUserController,
  loginUserController,
};
