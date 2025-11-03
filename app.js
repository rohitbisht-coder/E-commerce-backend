import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"
import { userRoutes } from "./src/features/users/user.routes.js";
import { productRoutes } from "./src/features/product/product.routes.js";
import { cartRoutes } from "./src/features/Cart/cart.routes.js";
import { orderRoutes } from "./src/features/Orders/order.routes.js";
import session from "express-session";
 const app = express()
 app.use(cors({origin:'http://localhost:3000',credentials: true}))
 app.use(session({
    name:'jwt',
    secret:process.env.session_secret_key,
    resave:true,
    saveUninitialized:true,
    cookie:{secure:false}
}))
 app.use(express.urlencoded({ extended: true }));
 app.use(express.json())
 app.use(express.static("public"))
app.use(cookieParser())
app.use("/api/user", userRoutes)
app.use("/api/product", productRoutes)
app.use("/api/cart", cartRoutes)
app.use("/api/orders", orderRoutes)
export {app}