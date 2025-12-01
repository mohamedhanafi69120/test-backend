// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, unique: true },
  },
  { timestamps: true } // createdAt / updatedAt
);

module.exports = mongoose.model("User", userSchema);
