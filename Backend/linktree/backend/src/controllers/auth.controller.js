import { generateToken } from "../utils/token.js";
import userModel from "../models/user.model.js";

export let registerUser = async (req, res) => {
  try {
    let { username, email, password } = req.body;

    const existingUser = await userModel.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    let newUser = await userModel.create({
      username,
      email,
      password,
    });

    let userData = newUser.toObject();
    delete userData.password;

    res.cookie("token", generateToken(newUser._id));

    return res.status(201).json({
      message: "User registered successfully",
      user: userData,
    });
  } catch (error) {
    if (error?.code === 11000) {
      let duplicateField = Object.keys(error.keyValue || {})[0] || "field";
      return res.status(409).json({
        message: `${duplicateField} already exists`,
      });
    }
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export let loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    let user = await userModel.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    let isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    user = user.toObject();
    delete user.password;

    res.cookie("token", generateToken(user._id));

    return res.status(200).json({
      message: "Login successful",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export let logoutUser = async (req, res) => {
  res.clearCookie("token");
  return res.status(200).json({
    message: "User logged out",
  });
};
