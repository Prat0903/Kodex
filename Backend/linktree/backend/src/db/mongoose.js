import mongoose from "mongoose";
import config from "../config/config.js";

let connectDb = async () => {
  try {
    await mongoose.connect(config.MONGO_URI);
    console.log("Database connected");
  } catch (error) {
    console.log("Error connecting to mongodb:", error);
    process.exit(1);
  }
};

export default connectDb;
