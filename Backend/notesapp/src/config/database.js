import mongoose from "mongoose";

let connectDb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/notesapp");
    console.log("Mongodb connected");
  } catch (error) {
    console.log("Error in connecting db", error);
  }
};

export default connectDb;
