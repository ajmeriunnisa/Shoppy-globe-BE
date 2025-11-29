import express from "express";
import { createCartItem, deleteCartItem, getCart, updateCartItem } from "../controllers/cart.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";

const router = express.Router();

/*
 @route POST /cart
 @desc Add item to cart
 @access Private
*/
router.post("/cart", authenticateUser, createCartItem);

/*
 @route PUT /cart/:id
 @desc Update quantity of a cart item
 @access Private
*/
router.put("/cart/:id", authenticateUser, updateCartItem);

/*
 @route DELETE /cart/:id
 @desc Remove item from cart
 @access Private
*/
router.delete("/cart/:id", authenticateUser, deleteCartItem);

/*
 @route GET /cart
 @desc Get items from cart
 @access Private
*/
router.get("/cart", authenticateUser, getCart);


export default router;