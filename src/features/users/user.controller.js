import { customErrorHandler } from "../../middlewares/errorHandler.js";
import userRepository from "./user.repository.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";
import CryptoJS from "crypto-js";
import dotenv from "dotenv"
dotenv.config()
export default class userController {
    constructor() {
        this.userController = new userRepository()
    }

    signUp = async (req, res, next) => {
        const encryptedData = req.body.data;
        const bytes = CryptoJS.AES.decrypt(encryptedData, process.env.crypto_secret_key);
        const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
        let password = decryptedData.password.toString();
        password = await bcrypt.hash(password, 12);
        const resp = await this.userController.createUser({ ...decryptedData, password });

        if (resp.success) {
            res.status(201).json({
                success: true,
                msg: "Registration successful",
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }

    signIn = async (req, res, next) => {
        const encryptedData = req.body.data;
        const bytes = CryptoJS.AES.decrypt(encryptedData, process.env.crypto_secret_key);
        const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
       let password = decryptedData.password.toString()
       let email = decryptedData.email
        const userData = { email, password };
        const resp = await this.userController.loginUser(userData);
        console.log(resp)
        if (resp.success) {
            const token = jwt.sign({ _id: resp._id, user: resp.res._id }, process.env.jwt_secret_key, {
                expiresIn: "1h"
            })
            req.session.token = token
            res
                .json({ success: true, msg: "Login successful", userType: resp.res.userType });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }

}

export const checkLoginUser = async (req, res) => {
    if(req.user){
        return res.status(200).json({userType:req.user.userType})
    }
  };

  export const userLogout = (req, res, next) => {
    req.session.destroy((err)=>{
        res.status(200).json({ success: true, msg: "logout successful" });
    })
};