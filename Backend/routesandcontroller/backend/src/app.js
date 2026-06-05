import express from "express";
import UserModel from "./models/user.model";

let app = express();

app.use(express.json());

app.post("/create-user", (req, res) => {
  try {
    let { name, email, mobile, password } = req.body;

    if (!name || !email || !mobile || !password)
      return res.status(400).json({
        message: "All fields are required!!",
      });

    let user = UserModel.create({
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
});

export default app;
