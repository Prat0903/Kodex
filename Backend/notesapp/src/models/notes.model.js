import mongoose from "mongoose";

let notesSchema = new mongoose.Schema({
  notes: String,
  description: String,
});

let NotesModel = mongoose.model("notes", notesSchema);

export default NotesModel;
