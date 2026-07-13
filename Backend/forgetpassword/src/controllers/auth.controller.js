const UserModel = require("../models/user.model");
let bcrypt = require("bcrypt");
let jwt = require("jsonwebtoken");

let regsiterController = async (req, res) => {
  try {
    let { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({
        message: "All fields are required",
      });

    let isExist = await UserModel.findOne({ email });

    if (isExist)
      return res.status(409).json({
        message: "User is already registered",
      });

    let hashedPassword = await bcrypt.hash(password, 10);

    let newUser = await UserModel.create({
      name,
      email,
      password: hashedPassword,
    });

    let token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });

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
    let { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({
        message: "All fields are required",
      });

    let isExisted = await UserModel.findOne({ email });

    if (!isExisted)
      return res.status(404).json({
        message: "User not found",
      });

    let comparePassword = await bcrypt.compare(password, isExisted.password);

    if (!comaprePassword)
      return res.status(401).json({
        message: "Invalid credentials",
      });

    let token = jwt.sign({ id: isExisted._id }, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });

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

module.exports = {
  regsiterController,
  loginController,
};
