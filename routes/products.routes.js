import { createProduct, deleteProduct, fetchProducts, fetchProductsById, updateProduct } from "../controllers/product.controller.js";

import express from "express";
const router = express.Router();

/*
 @route   GET /products
 @desc    Fetch all products
 @access  Public
*/
router.get("/products", fetchProducts);

/*
 @route   GET /products/:id
 @desc    Fetch a single product using its ID
 @access  Public
*/
router.get("/products/:id", fetchProductsById);

/*
 @route   POST /products
 @desc    Create a new product
 @access  Public
*/
router.post("/products", createProduct);

/*
 @route   PUT /products/:id
 @desc    Update an existing product by ID
 @access  Public
*/
router.put("/products/:id", updateProduct);

/*
 @route   DELETE /products/:id
 @desc    Delete a product by ID
 @access  Public
*/
router.delete("/products/:id", deleteProduct);

export default router;
