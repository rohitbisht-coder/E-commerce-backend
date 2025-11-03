import mongoose from "mongoose";

export const cartSchma = new mongoose.Schema({
 userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"ecom-users"                    
  },       
  productId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"ecom-products"                    
  },
  quantity:Number
})
