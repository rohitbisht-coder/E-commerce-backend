import mongoose from "mongoose";

export const productSchma = new mongoose.Schema({
  title:String,
  image:String,
 userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"ecom-users"                    
  },  
  category:{type:String , enum:["men's clothing" , "electronics" , "women's clothing" , "jewelery"]},     
  description:{type:String},
  price:Number
})
