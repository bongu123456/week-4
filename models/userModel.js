// models/userModel.js
import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      minLength: 4
    },
    password: {
      type: String,
      required: true
    },
    age: {
      type: Number,
      required: true
    }
  },
  {
    strict: "throw",
    timestamps: true
  }
);

export const UserModel = model("user", userSchema)