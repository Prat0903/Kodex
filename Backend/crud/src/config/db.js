let mongoose = require("mongoose");

let connectDB = async () => {
  try {
    await mongoose.connect("mongodb://0.0.0.0/crud");
    console.log("connected to mongodb!!");
  } catch (error) {
    console.log("Error while connecting to DB", error);
  }
};

module.exports = connectDB;
