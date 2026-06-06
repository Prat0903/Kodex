import UserModel from "../models/user.model.js";

export let registerUserController = async (req, res) => {
  try {
    let { name, email, mobile, password } = req.body;

    if (!name || !email || !mobile || !password)
      return res.status(400).json({
        message: "All fields are required!!",
      });

    let user = await UserModel.create({
      name,
      email,
      mobile,
      password,
    });

    return res.status(201).json({
      message: "User created successfully!!",
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export let getAllUsersController = async (req, res) => {
  try {
    let users = await UserModel.find();

    return res.status(200).json({
      message: "User fetched successfully!!",
      users,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
