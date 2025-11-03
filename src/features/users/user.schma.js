import mongoose from "mongoose";

export const userSchma = new mongoose.Schema({
    name: {
    type: String,
    required: [true, "name is required"],
  },
  email: {
    type: String,
    unique: true,
    required: [true, "email is required"],
    match: [/^([a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/, 'Invalid email format.'],
  },
  userType:{type:String , enum:["user" , "seller"], default: 'user' , required:true},
  password: { type: String, required: [true, "password is required"] ,    minlength: [6, 'Password must be at least 6 characters long.']
  },
})
