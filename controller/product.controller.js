import Product from '../models/product.models.js';


export const createProducts = async (req, res) => {
    try {
        const product = Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        console.error('An error occurred:', error.message);
    }
}

export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        console.error('An error occurred:', error.message);
    }
}
export const getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.json(product);
    } catch (error) {
        console.error('An error occurred:', error.message);
    }
}
export const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(product);
    } catch (error) {
        console.error('An error occurred:', error.message);
    }
}
export const deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.status(204).send();
    } catch (error) {
        console.error('An error occurred:', error.message);
    }
}


