import { customErrorHandler } from "../../middlewares/errorHandler.js";
import productRepository from "./product.reopsitory.js";

export default class productController {
    constructor() {
        this.productController = new productRepository()
    }
    addNewProduct = async (req, res, next) => {
        const { _id } = req.user
        const image = "product-images/" + req.file.filename;
        const resp = await this.productController.createproduct({ ...req.body, image, userId: _id });
        if (resp.success) {
            res.status(201).json({
                success: true,
                msg: "Product Registered",
                res: resp.res,
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }

    removeProduct = async (req, res, next) => {
        const { _id } = req.user
        const {ProductId} = req.body
        const resp = await this.productController.removeProduct(ProductId, _id);
        if (resp.success) {
            res.status(200).json({
                success: true,
                msg: "Product Removed",
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }

    editProduct = async (req, res, next) => {
        const { _id } = req.user
        const image = "product-images/" + req.file.filename;
        const resp = await this.productController.editProduct({ ...req.body, image }, _id);
        if (resp.success) {
            res.status(201).json({
                success: true,
                msg: "Product Updated",
                res: resp.res,
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }

    getSellingProducts = async (req, res, next) => {
        const { _id } = req.user
        const resp = await this.productController.getSellingItems(_id);
        if (resp.success) {
            res.status(201).json({
                res: resp.res
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }


    filterProducts = async (req, res, next) => {
        const category = req.params.category
        const resp = await this.productController.filterProductByCategory(category);
        if (resp.success) {
            res.status(201).json({
                res: resp.res
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }

    singleProduct = async (req, res, next) => {
        const productID = req.params.productId
        const resp = await this.productController.getSingleProduct(productID);
        if (resp.success) {
            res.status(201).json({
                res: resp.res
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }



    getAllProducts = async (req, res, next) => {
        const resp = await this.productController.getProducts();
        if (resp.success) {
            res.status(201).json({
                res: resp.res
            });
        } else {
            next(new customErrorHandler(resp.error.statusCode, resp.error.msg));
        }
    }
}


