const UserModel = require("../models/user.model");
const asyncHandler = require("../utils/asyncHandler");

let registerController = asyncHandler(async (req, res) => {
  try {
    let { name, email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({
        message: "All fields are required",
      });

    let user = UserModel.create({
      name,
      email,
      password,
    });

    return res.status(201).json({
      message: "user registered successfully",
      user: user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

module.exports = {
  registerController,
};
