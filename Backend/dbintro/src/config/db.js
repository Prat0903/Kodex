let mongoose = require("mongoose");

let connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://prateek:kodex123@cluster1.cnbox12.mongodb.net/userdb",
    );
    console.log("Connected to DB!!");
  } catch (error) {
    console.log("Error while connecting to DB", error);
  }
};

module.exports = connectDB;
