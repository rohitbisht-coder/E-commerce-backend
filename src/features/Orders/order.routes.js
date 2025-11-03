import express from "express"
import orderController from "./order.controller.js"
import { auth } from "../../middlewares/jwtAuth.js"

export const orderRoutes = express.Router()
const OrderController = new orderController()

orderRoutes.route("/addOrder").post(auth , OrderController.addOrder)
orderRoutes.route("/getAllOrder").get(auth , OrderController.getAllOrder)