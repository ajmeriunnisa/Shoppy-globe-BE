import mongoose from "mongoose";
/*
 Product Schema
 - Contains all required fields for a product
*/
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Product name is required"],
        trim: true
    },

    price: {
        type: Number,
        required: [true, "Price is required"],
        min: [1, "Price must be at least 1"]
    },

    description: {
        type: String,
        required: [true, "Description is required"],
        minlength: [10, "Description must be at least 10 characters"]
    },

    category: {
        type: String,
        required: [true, "Category is required"],
        trim: true
    },

    stock: {
        type: Number,
        required: [true, "Stock is required"],
        min: [0, "Stock cannot be negative"]
    },

    image: {
        type: String,
        required: [true, "Product image URL is required"]
    }

}, { timestamps: true });  // Adds createdAt & updatedAt fields automatically

const productModel = mongoose.model("products", productSchema)

export default productModel;