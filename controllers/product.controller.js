import productModel from "../models/product.model.js";

/*
 Create a new product
 Fetch all products
 - Returns array of products
 - Handles internal server errors
*/
export async function createProduct(req, res) {
    try {
        const { name, price, description, category, stock, image } = req.body;

        // Input validation
        if (!name || !price || !description || !category || !stock) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newProduct = new productModel({ name, price, description, category, stock, image });
        const savedProduct = await newProduct.save();

        res.status(201).json({
            message: "Product created successfully",
            savedProduct
        });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
}

/*
 Fetch all products
 - Returns array of products
 - Handles internal server errors
*/
export function fetchProducts(req, res) {
    productModel.find()
        .then((products) => {
            res.status(200).json(products);
        })
        .catch((err) => {
            res.status(500).json({
                message: "Internal Server Error",
                error: err.message
            });
        });
}

/*
 Fetch product by ID
 - Validates product exists
 - Handles invalid / non-existing IDs
*/
export function fetchProductsById(req, res) {
    const productId = req.params.id;

    productModel.findById(productId)
        .then((product) => {
            if (!product) {
                return res.status(404).json({
                    message: `Product with id ${productId} does not exist`
                })
            }
            res.status(200).json(product);
        })
        .catch((err) => {
            res.status(500).json({
                message: "Internal Server Error",
                error: err.message
            });
        });
}

/*
 Update an existing product by ID
 - Expects product ID in req.params and fields to update in req.body
 - Returns the updated product
 - Returns 404 if product not found
 - Returns 500 for internal server errors
*/

export async function updateProduct(req, res) {
    try {
        const productId = req.params.id;
        const updateData = req.body;

        const updatedProduct = await productModel.findByIdAndUpdate(
            productId,
            updateData,
            { new: true, runValidators: true } // ensures validation rules apply
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: `Product with ID ${productId} not found` });
        }

        res.status(200).json({
            message: "Product updated successfully",
            updatedProduct
        });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
}

/*
 Delete a product by ID
 - Expects product ID in req.params
 - Returns the deleted product
 - Returns 404 if product not found
 - Returns 500 for internal server errors
*/

export async function deleteProduct(req, res) {
    try {
        const productId = req.params.id;

        const deletedProduct = await productModel.findByIdAndDelete(productId);

        if (!deletedProduct) {
            return res.status(404).json({ message: `Product with ID ${productId} not found` });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            deletedProduct
        });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
}
