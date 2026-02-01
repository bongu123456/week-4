import { Schema, model } from "mongoose";


const userSchema = new Schema(
  {
    // Username field
    username: {
      type: String,
      required: true,
      minlength: 4
    },

    // Password field
    password: {
      type: String,
      required: true
    },

    // Age field
    age: {
      type: Number,
      required: true,
      min: 18,
      max: 25
    }
  },
  {
    timestamps: true
  }
);


// Export User Model
export const UserModel = model("User", userSchema);
