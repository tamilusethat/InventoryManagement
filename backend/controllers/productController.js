import Product from "../models/Product.js";

// Add new product
export const addProduct = async (req, res) => {
    try {
        const { name, category, price, quantity, description } = req.body;

        const product = new Product({
            name,
            category,
            price,
            quantity,
            description
        });

        const savedProduct = await product.save();

        res.status(201).json({
            message: "Product added successfully",
            product: savedProduct
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add product",
            error: error.message
        });
    }
};


// Get all products
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            message: "Products retrieved successfully",
            products
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve products",
            error: error.message
        });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update product",
            error: error.message
        });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete product",
            error: error.message
        });
    }
};