import express from "express";
import mongoose from "mongoose";
import cookies from "cookie-parser";
import jwt from "jsonwebtoken";

import NotesModel from "./models/notes.model.js";
import UserModel from "./models/user.model.js";
import { authMiddleware } from "./middleware/auth.middleware.js";

let app = express();

app.use(express.json());
app.use(cookies());

app.post("/api/auth/register", async (req, res) => {
  let { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({
      message: "Name, Email and Password are required",
    });

  if (name.trim().length < 3)
    return res.status(400).json({
      message: "Name should be atleast 4 characters long",
    });

  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  if (password.trim().length < 6)
    return res.status(400).json({
      message: "Password must be atleast 6 charcters long",
    });

  let newUser = await UserModel.create({
    name,
    email,
    password,
  });

  let token = jwt.sign(
    { id: newUser._id, email: newUser.email },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token);

  return res.status(201).json({
    message: "User registered successfully",
    user: newUser,
  });
});

app.post("/api/auth/login", async (req, res) => {
  let { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({
      message: "Email and Password are required",
    });

  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  if (password.trim().length < 6)
    return res.status(400).json({
      message: "Password must be atleast 6 characters long",
    });

  let isExisted = await UserModel.findOne({ email });

  if (!isExisted)
    return res.status(404).json({
      message: "User not found",
    });

  if (!(await isExisted.matchPassword(password)))
    return res.status(401).json({
      message: "Invalid credential",
    });

  let token = jwt.sign(
    { id: isExisted._id, email: isExisted.email },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token);

  return res.status(200).json({
    message: "User logged in",
    user: isExisted,
  });
});

// app.get("/api/auth/me", async (req, res) => {
//   let token = req.cookies.token;

//   console.log("Token from req ->", token);
// });

app.post("/api/notes", authMiddleware, async (req, res) => {
  let { title, description } = req.body;

  if (!title || !description)
    return res.status(400).json({
      message: "Title and Description is required",
    });

  if (title.length < 3)
    return res.status(400).json({
      message: "Title must be at least 3 characters long",
    });

  if (description.length < 10)
    return res.status(400).json({
      message: "Description must be atleast 10 characters long",
    });

  let newNote = await NotesModel.create({
    title,
    description,
    user: req.user.email,
  });

  return res.status(201).json({
    message: "Note created successfully",
    note: newNote,
  });
});

app.get("/api/notes", authMiddleware, async (req, res) => {
  let getNotes = await NotesModel.find({
    user: req.user.email,
  });

  return res.status(200).json({
    message: "Notes fetched successfully",
    notes: getNotes,
  });
});

app.patch("/api/notes/:noteId", authMiddleware, async (req, res) => {
  let { noteId } = req.params;
  let { description } = req.body;

  if (!mongoose.Types.ObjectId.isValid(noteId))
    return res.status(400).json({
      message: "Invalid note ID",
    });

  if (!description)
    return res.status(400).json({
      message: "Description is required",
    });

  if (description.trim().length < 10)
    return res.status(400).json({
      message: "Description should be 10 characters long",
    });

  let note = await NotesModel.findOne({
    _id: noteId,
    user: req.user.email,
  });

  if (!note)
    return res.status(404).json({
      message: "Note not found",
    });

  note.description = description;
  await note.save();

  return res.status(200).json({
    message: "Note updated successfully",
    note,
  });
});

app.delete("/api/notes/:noteId", authMiddleware, async (req, res) => {
  let { noteId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(noteId))
    return res.status(400).json({
      message: "Invalid note ID",
    });

  let note = await NotesModel.findOneAndDelete({
    _id: noteId,
    user: req.user.email,
  });

  if (!note)
    return res.status(404).json({
      message: "Note not found",
    });

  return res.status(200).json({
    message: "Note deleted successfully",
  });
});

export default app;
