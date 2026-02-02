// File: apis/productApi.js
import express from "express";
import ProductModel from "../models/productModel.js";

export const productApi = express.Router();

// POST /product - create new product
productApi.post("/product", async (req, res, next) => {
  try {
    const newProduct = new ProductModel(req.body);
    await newProduct.save();
    res.status(201).json({ message: "Product created successfully", payload: newProduct });
  } catch (err) {
    next(err);
  }
});

// GET /products - fetch all products
productApi.get("/products", async (req, res, next) => {
  try {
    const products = await ProductModel.find();
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
});

// GET /product/:id - fetch product by ID
productApi.get("/product/:id", async (req, res, next) => {
  try {
    const product = await ProductModel.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
});

// PUT /product/:id - update product by ID
productApi.put("/product/:id", async (req, res, next) => {
  try {
    const updatedProduct = await ProductModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ message: "Product updated successfully", payload: updatedProduct });
  } catch (err) {
    next(err);
  }
});

// DELETE /product/:id - delete product by ID
productApi.delete("/product/:id", async (req, res, next) => {
  try {
    const deletedProduct = await ProductModel.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ message: "Product deleted successfully", payload: deletedProduct });
  } catch (err) {
    next(err);
  }
});

export default productApi;
