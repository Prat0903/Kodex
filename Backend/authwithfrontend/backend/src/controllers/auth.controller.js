const { registerService, loginService } = require("../services/auth.service");

let registerController = async (req, res) => {
  try {
    let { newUser, token } = await registerService(req.body);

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
    let { isExisting, token } = await loginService(req.body);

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
