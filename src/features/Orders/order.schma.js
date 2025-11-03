import mongoose from "mongoose";

export const orderSchma = new mongoose.Schema({
    date: { type: Date},
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"ecom-users" 
    },
    orders:Array,
    totalBill:Number
})
