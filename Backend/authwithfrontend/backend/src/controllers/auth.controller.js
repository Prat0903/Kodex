let UserModel = require("../models/user.model");
let bcrypt = require("bcrypt");
let jwt = require("jsonwebtoken");

let registerController = async (req, res) => {
  try {
    let { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({
        message: "All fields are required",
      });

    let isExisting = await UserModel.find({ email });

    if (isExisting)
      return res.status(409).json({
        message: "User is already registered",
      });

    let hashedPass = await bcrypt.hash(password, 10);

    let newUser = await UserModel.create({
      name,
      email,
      password: hashedPass,
    });

    let token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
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

    let isExisting = await UserModel.find({ email });

    if (!isExisting)
      return res.status(404).json({
        message: "User not found",
      });

    let comparePass = await bcrypt.compare(password, isExisting.password);

    if (!comparePass)
      return res.status(401).json({
        message: "Invalid credential",
      });

    let token = jwt.sign({ id: isExisting._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token);

    return res.status(200).json({
      message: "User logged in successfully",
      user: isExisting,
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
};
