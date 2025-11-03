import express from "express"
import productController from "./product.controller.js"
import { uploadeFile } from "../../middlewares/imageUploadMiddleware.js"
import { auth, authByUserRole } from "../../middlewares/jwtAuth.js"


export const productRoutes = express.Router()
const ProductController = new productController()

productRoutes.route("/addProduct").post(auth, authByUserRole,uploadeFile.single("image") , ProductController.addNewProduct)
productRoutes.route("/removeProduct").delete(auth,authByUserRole,ProductController.removeProduct)
productRoutes.route("/updateProduct").put(auth,authByUserRole, uploadeFile.single("image") ,ProductController.editProduct)
productRoutes.route("/getSelling-products").get(auth,authByUserRole ,ProductController.getSellingProducts)
productRoutes.route("/getFilter-products/:category").get(ProductController.filterProducts)
productRoutes.route("/getAllProducts").get(ProductController.getAllProducts)
productRoutes.route("/getSingleProduct/:productId").get(ProductController.singleProduct)





