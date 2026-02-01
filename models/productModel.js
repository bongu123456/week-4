import mongoose from "mongoose";

// Create product schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  category: { type: String }
});

// Create Product model
const ProductModel = mongoose.model("Product", productSchema);

// Export the model
export default ProductModel;
