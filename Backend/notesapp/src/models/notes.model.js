import mongoose from "mongoose";

let notesSchema = new mongoose.Schema({
  title: String,
  description: String,
  user: String,
});

let NotesModel = mongoose.model("notes", notesSchema);

export default NotesModel;
