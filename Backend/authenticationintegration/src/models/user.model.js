let mongoose = require("mongoose");

let userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "name is required"],
      trim: true,
    },
    password: {
      type: String,
      required: [true, "password is required"],
    },
    mobile: {
      type: String,
      minlength: 10,
      maxlength: 10,
      required: [true, "mobile is required"],
    },
  },
  {
    timestamps: true,
  },
);

let UserModel = mongoose.model("users", userSchema);

module.exports = UserModel;
