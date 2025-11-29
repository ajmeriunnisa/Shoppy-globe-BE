import cartModel from "../models/cart.model.js"
import productModel from "../models/product.model.js";

/*
 @desc   Add item to cart
 @route  POST /cart
 @access Private
*/
export async function createCartItem(req, res) {
    try {
        // console.log("req.user",req.user);
        const userId = req.user.userId;
        const { productId, quantity } = req.body;

        if (!productId || !quantity) {
            return res.status(400).json({ message: "productId and quantity are required" });
        }

        if (typeof quantity !== "number" || quantity <= 0) {
            return res.status(400).json({ message: "Quantity must be a positive number" });
        }

        // Check if product exists
        const productExists = await productModel.findById(productId);
        if (!productExists) {
            return res.status(404).json({ message: "Product not found" });
        }

        //Create cart item
        const newCartItem = new cartModel({
            productId: productId,
            quantity: quantity,
            userId: userId,
        });

        const savedItem = await newCartItem.save();
        res.status(201).json({
            message: "Item added to cart",
            savedItem
        });
    }
    catch (err) {
        // console.log("cartError",err);

        res.status(500).json({
            message: "Internal Server Error",
            error: err.message
        });
    }
}

/*
 @desc Update cart item quantity
 @route PUT /cart/:id
 @access Private
*/
export async function updateCartItem(req, res) {
    try {
        const cartId = req.params.id;
        const { quantity } = req.body;

        if (!quantity || quantity <= 0) {
            return res.status(400).json({
                message: "Quantity must be a number greater than 0"
            });
        }

        const cartItem = await cartModel.findById(cartId);

        if (!cartItem) {
            return res.status(404).json({
                message: `Cart item with ID ${cartId} not found`
            });
        }

        cartItem.quantity = quantity;
        const updatedItem = await cartItem.save();

        res.status(200).json(updatedItem)
    }
    catch (err) {
        res.status(500).json({
            message: "Internal Server Error",
            error: err.message
        });
    }
}

/*
 @desc Delete cart item
 @route DELETE /cart/:id
 @access Private
*/
export async function deleteCartItem(req, res) {
    try {
        const cartId = req.params.id;

        const deletedItem = await cartModel.findByIdAndDelete(cartId);

        if (!deletedItem) {
            return res.status(404).json({
                message: `Cart item with ID ${cartId} not found`
            });
        }

        res.status(200).json({
            message: "Cart item removed successfully",
            deletedItem
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Internal Server Error",
            error: err.message
        });
    }
}

/*
 @desc Get cart items
 @route GET /cart
 @access Private
*/
export async function getCart(req, res) {
    try {
        const userId = req.user.userId;

        const cartItems = await cartModel.find({ userId })
            .populate("productId", "name price description image");

        res.status(200).json({
            count: cartItems.length,
            cartItems
        });

    } catch (err) {
        res.status(500).json({
            message: "Internal Server Error",
            error: err.message
        });
    }
}
