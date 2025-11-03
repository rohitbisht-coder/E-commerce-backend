import express from "express"
import userController, {  checkLoginUser, userLogout } from "./user.controller.js"
import { auth } from "../../middlewares/jwtAuth.js"

export const userRoutes = express.Router()
const UserController = new userController()

userRoutes.route("/signup").post(UserController.signUp)
userRoutes.route("/signin").post(UserController.signIn)
userRoutes.route("/logout").post(userLogout)
userRoutes.route("/getAuth").post(auth , checkLoginUser)

