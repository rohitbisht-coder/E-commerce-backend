import mongoose from "mongoose";
import { cartSchma } from "./cart.schma.js";

export const cartModel = mongoose.model("ecom-cart", cartSchma);

export default class cartRepository {

    async addToCart(productId, userId) {
        try {
            const findProductInCart = await cartModel.findOne({ userId, productId });
            if (findProductInCart) {
                const updatedProduct = await cartModel.findOneAndUpdate(
                    { userId, productId },
                    { $set: { quantity: findProductInCart.quantity + 1 } },
                    { new: true }
                );
                return { success: true, updatedProduct  , msg:"Product Added To Cart successfully" };
            } else {
                const newProduct = new cartModel({
                    userId,
                    productId,
                    quantity: 1,
                });
                await newProduct.save();
                return { success: true, newProduct , msg:"Product Added To Cart"};
            }
        } catch (err) {
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }

    async changeQuantity(productId, userId , quantity) {
        try {
                await cartModel.findOneAndUpdate(
                    { userId, productId },
                    { $set: { quantity:quantity} },
                    { new: true }
                );
                return { success: true, msg: " product quantity changed " };
        } catch (err) {
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }




    async removePoductFromCart(productId, userId) {
        try {
            const findProductInCart = await cartModel.findOne({ userId, productId });
                await cartModel.findByIdAndDelete(findProductInCart._id)
                return { success: true, msg: "Prduct Removed From Cart" };
        } catch (err) {
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }

    async getCartItems(userId) {
        try {
            const cartProducts = await cartModel.find({userId:userId}).populate("productId");
           const cart = cartProducts.map((product)=>{
            return {
                product : product.productId,
                quantity:product.quantity
            }
           })
            return { success: true, res: cart };
        } catch (err) {
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }
}
