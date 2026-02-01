import express from "express";

// Import mongoose connect function
import { connect } from "mongoose";

// Import Product API router
import productApi from "./apis/productApi.js";

// Import User API router
import userApi from "./apis/userApi.js";


// Create express application
const app = express();


// Convert JSON request body into JS object
app.use(express.json());



// Connect to MongoDB database
connect("mongodb://127.0.0.1:27017/productdb")
  .then(() => console.log(" MongoDB Connected Successfully"))
  .catch((err) => console.log(" DB Connection Error:", err));



// Product routes working here
app.use("/product-api", productApi);

// User routes separate here
app.use("/user-api", userApi);



const PORT = 4000;

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
