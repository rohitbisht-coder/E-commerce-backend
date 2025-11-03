import mongoose from "mongoose";
import fs from "fs"
import path from "path";
import { productSchma } from "./product.schma.js";
export const productModel = mongoose.model("ecom-products", productSchma);

export default class productRepository {
    async createproduct(productData) {
        try {
            const newproduct = new productModel(productData);
            await newproduct.save()
            return { success: true, res: newproduct };
        } catch (err) {
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }

    async removeProduct(ProductId, userId) {
        try {
            const findProduct = await productModel.findById(ProductId)
            if (userId == findProduct.userId.toString()) {
                const imagePath = findProduct.image;
                console.log("ImagePath " + imagePath)
                const fullImagePath = path.join("public", imagePath);
                await fs.promises.access(fullImagePath);
                await fs.promises.unlink(fullImagePath);
                await productModel.findByIdAndDelete(ProductId);
            }
            return { success: true, error: { statusCode: 200, msg: "Product Removed Succesfully" } };
        } catch (err) {
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }
    async editProduct(productData, userId) {
        try {
            const findProduct = await productModel.findById(productData.productId)
            if (userId == findProduct.userId.toString()) {
                const imagePath = findProduct.image;
                const fullImagePath = path.join("public", imagePath);
                await fs.promises.access(fullImagePath);
                await fs.promises.unlink(fullImagePath);
                await productModel.updateOne({ _id: productData.productId }, { $set: { title: productData.title, description: productData.description, price: productData.price, image: productData.image } });
                return { success: true, error: { statusCode: 200, msg: "Product Updated Succesfully" } };
            }
        } catch (err) {
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }

    async getSellingItems(userId) {
        try {
            const products = await productModel.find({ userId });
            return { success: true, res: products };
        } catch (err) {
            console.log(err)
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }

    async filterProductByCategory(category) {
        try {
            const products = await productModel.find({ category: category });
            return { success: true, res: products };
        } catch (err) {
            console.log(err)
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }


    async getProducts() {
        try {
            const products = await productModel.find();
            return { success: true, res: products };
        } catch (err) {
            console.log(err)
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }

    async getSingleProduct(productID) {
        try {
            const product = await productModel.findOne({ _id: productID });
            return { success: true, res: product };
        } catch (err) {
            console.log(err)
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }


}
