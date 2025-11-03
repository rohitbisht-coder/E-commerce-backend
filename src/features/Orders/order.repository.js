import mongoose from "mongoose";
import { orderSchma } from "./order.schma.js";
import { cartModel } from "../Cart/cart.repository.js";

const orderModel = mongoose.model("ecom-orders", orderSchma);
// 
export  
default class orderRepository {
    async addOrder(userId , totalBill) {
        try {
            const cartProducts = await cartModel.find({userId:userId.toString()}).populate({path:"productId" , select:"title price"});
            const orderData =  cartProducts.map((item) => ({
                productTitle : item.productId.title,
                productPrice:item.productId.price,
                quantity:item.quantity,
                
              }));
            const newOrder =  new orderModel({date: Date.now(),userId, orders:orderData , totalBill })
            await newOrder.save()
            await cartModel.deleteMany({userId:userId})
            return { success: true, res: cartProducts };
        } catch (err) {
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    } 

    async findOrder(userId){
        try{
            const allOrder = await orderModel.find({userId:userId}).sort({_id:-1})
            return { success: true,  allOrder };
        }catch (err) {
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }
} 
