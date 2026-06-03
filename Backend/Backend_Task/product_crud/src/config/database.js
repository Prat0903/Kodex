import mongoose from "mongoose";

let connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://prateek:kodex123@cluster1.cnbox12.mongodb.net/product_crud",
    );
    console.log("mongodb connected!!");
  } catch (error) {
    console.log("error in connecting DB!!");
  }
};

export default connectDB;
