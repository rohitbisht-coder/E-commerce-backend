import express from "express"
import cartController from "./cart.controller.js"
import { auth } from "../../middlewares/jwtAuth.js"

export const cartRoutes = express.Router()
const CartController = new cartController()
cartRoutes.route("/addToCart").post(auth , CartController.addProductToCart)
cartRoutes.route("/updateQuantity").patch(auth , CartController.updateQuantity)
cartRoutes.route("/removeProductFromCart").delete(auth , CartController.removeProduct)
cartRoutes.route("/cart-items").get(auth , CartController.getCartProducts)
