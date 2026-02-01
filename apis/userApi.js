import express from "express";

// Import User model from models folder
import { UserModel } from "../models/userModel.js";

// Create Router object
const userApi = express.Router();



// Route to fetch all users from database
userApi.get("/users", async (req, res, next) => {
  try {
    // Find all user documents in MongoDB
    const usersList = await UserModel.find();

    // Send response with users list
    res.status(200).json({
      message: "Users List",
      payload: usersList
    });
  } catch (err) {
    // Pass error to Express error handler
    next(err);
  }
});


// Route to create a new user
userApi.post("/users", async (req, res, next) => {
  try {
    // Get new user data from request body
    const newUser = req.body;

    // Create a new document using UserModel
    const newUserDoc = new UserModel(newUser);

    // Save the new user document into MongoDB
    await newUserDoc.save();

    // Send success response after creation
    res.status(201).json({
      message: "User created successfully",
      payload: newUserDoc
    });
  } catch (err) {
    // Pass error to Express error handler
    next(err);
  }
});


// Route to update user details using ID
userApi.put("/users/:id", async (req, res, next) => {
  try {
    // Update user by ID from URL params
    const updatedUser = await UserModel.findByIdAndUpdate(
      req.params.id,          // ID from URL
      { $set: req.body },     // Fields to update
      { new: true, runValidators: true } // Return updated doc & validate
    );

    // If user not found, return 404 error
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Send updated user as response
    res.status(200).json({
      message: "User updated successfully",
      payload: updatedUser
    });
  } catch (err) {
    next(err);
  }
});


// Route to delete user by ID
userApi.delete("/users/:id", async (req, res, next) => {
  try {
    // Get ID from URL params
    const objId = req.params.id;

    // Delete user document from MongoDB
    const deletedUser = await UserModel.findByIdAndDelete(objId);

    // If user not found, return 404 error
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Send success response after deletion
    res.status(200).json({
      message: "User removed successfully",
      payload: deletedUser
    });
  } catch (err) {
    next(err);
  }
});



// Export Router
export default userApi;
