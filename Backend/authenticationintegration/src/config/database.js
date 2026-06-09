let mongoose = require("mongoose");

let connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("mongodb connected");
  } catch (error) {
    console.log("Error in connecting db", error);
  }
};

module.exports = connectDb;
