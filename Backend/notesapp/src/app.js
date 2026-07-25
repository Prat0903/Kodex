import express from "express";
import NotesModel from "./models/notes.model.js";
import mongoose from "mongoose";

let app = express();

app.use(express.json());

app.post("/api/notes", async (req, res) => {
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
  });

  return res.status(201).json({
    message: "Note created successfully",
    note: newNote,
  });
});

app.get("/api/notes", async (req, res) => {
  let getNotes = await NotesModel.find();

  return res.status(200).json({
    message: "Notes fetched successfully",
    notes: getNotes,
  });
});

app.patch("/api/notes/:noteId", async (req, res) => {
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

  let note = await NotesModel.findById(noteId);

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

app.delete("/api/notes/:noteId", async (req, res) => {
  let { noteId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(noteId))
    return res.status(400).json({
      message: "Invalid note ID",
    });

  let note = await NotesModel.findByIdAndDelete(noteId);

  if (!note)
    return res.status(404).json({
      message: "Note not found",
    });

  return res.status(200).json({
    message: "Note deleted successfully",
  });
});

export default app;
