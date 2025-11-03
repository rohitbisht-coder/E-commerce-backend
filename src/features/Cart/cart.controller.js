import { customErrorHandler } from "../../middlewares/errorHandler.js";
import cartRepository from "./cart.repository.js";

export default class cartController{
    constructor (){
        this.cartController = new cartRepository()
    }

    addProductToCart=async(req,res,next)=>{
        const {_id}=req.user
        const {productId} = req.body
        const resp = await this.cartController.addToCart(productId,_id);
    
        if (resp.success) {
            res.status(201).json({
                success: true,
                res:resp.newProduct,
                msg: resp.msg
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }

    
    updateQuantity=async(req,res,next)=>{
        const {_id}=req.user
        const {productId , quantity} = req.body
        const resp = await this.cartController.changeQuantity(productId,_id, quantity);
        if (resp.success) {
            res.status(201).json({
                success: true,
                msg: resp.msg
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }
    removeProduct=async(req,res,next)=>{
        const {_id}=req.user
        const {productId} = req.body
        const resp = await this.cartController.removePoductFromCart(productId,_id);
        if (resp.success) {
            res.status(201).json({
                success: true,
                msg: resp.msg
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }
    

    getCartProducts = async(req,res,next)=>{
        const {_id}=req.user
        const resp = await this.cartController.getCartItems(_id);
        if (resp.success) {
            res.status(201).json({
                res:resp.res
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }
}