import exp from "express";
import mongoose from "mongoose";

import { userApi } from "./apis/userApi.js";
import { productApi } from "./apis/productApi.js";

//create express application object
const app = exp();
//store port number in variable
const port = 4000;
//middleware to convert incoming JSON into javascript object
app.use(exp.json());

//function to connect MongoDB database
async function connectDB() {
  try {
    //Connect to MongoDB database
    await mongoose.connect("mongodb://localhost:27017/ecomdb");
    //print succes message if DB is connected
    console.log("DB Connected");

//Start server only after DB connection is successful
    app.listen(port, () =>
      console.log(` Server running on port ${port}`)
    );
  } catch (err) {
    console.log(" DB Error:", err);
  }
}
//call the connectDB function to connect database
connectDB();

//use userApi routes when URL starts with /user-api
app.use("/user-api", userApi);
//Use productApi routes when URL starts with /product-api
app.use("/product-api", productApi);
