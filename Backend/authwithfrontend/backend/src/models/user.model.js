let mongoose = require("mongoose");

let userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "name is required"],
    },
    email: {
      type: String,
      trim: true,
      required: [true, "name is required"],
      unique: [true, "email is required"],
    },
    password: {
      type: String,
      trim: true,
      required: [true, "name is required"],
    },
  },
  {
    timestamps: true,
  },
);

let UserModel = mongoose.model("users", userSchema);

module.exports = UserModel;
