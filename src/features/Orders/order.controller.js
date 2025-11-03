import { customErrorHandler } from "../../middlewares/errorHandler.js";
import orderRepository from "./order.repository.js";

export default class orderController{
    constructor (){
        this.orderController = new orderRepository()
    }

    addOrder = async(req,res,next)=>{
        const {_id}=req.user
        const {totalBill}  = req.body
        const resp = await this.orderController.addOrder(_id , totalBill);
        if (resp.success) {
            res.status(201).json({
                res:resp.res
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }

    getAllOrder= async(req,res,next)=>{
        const {_id}=req.user
        const resp = await this.orderController.findOrder(_id);
        if (resp.success) {
            res.status(201).json({
                res:resp.allOrder
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }
}