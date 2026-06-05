import mongoose from "mongoose";

let connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("mongodb connected!!");
  } catch (error) {
    console.log("erorr in connecting db", error);
  }
};

export default connectDB;
