import jwt from "jsonwebtoken";
import { userModel } from "../features/users/user.repository.js";
import { ErrorHandler } from "../utils/errorHandler.js";
import dotenv  from "dotenv"
dotenv.config()
export const auth = async (req, res, next) => {
  const  jwtToken = req.session.token;
  if (!jwtToken) {
    return;
  }
  jwt.verify(jwtToken, process.env.jwt_secret_key, async(err, data) => {
    if (err) {
      return;
    }else{
      const user = await userModel.findById(data.user)
      req.user= user
      next()
    }
  });
};

export const authByUserRole = (req,res,next) => {
    if (!req.user) {
      return next(new ErrorHandler(401, 'User not authenticated'));
    }
    if (req.user.userType !== "seller") {
      return next(
        new ErrorHandler(
          403,
          `Role: ${req.user.userType} is not allowed to access this resource`
        )
      );
    }
    next();
};
