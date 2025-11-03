import mongoose, { Mongoose } from "mongoose";
import { userSchma } from "./user.schma.js";
import { comparePassword } from "../../utils/hashPassword.js";

export const userModel = mongoose.model("ecom-users", userSchma);


export default class userRepository {
    async createUser(userData) {
        try {
            const newUser = new userModel(userData);
            await newUser.save()
            return { success: true, res: newUser };
        } catch (err) {
            console.log(err)
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }

    async loginUser(userData) {
        const { email, password } = userData
        try {
            const findUser = await userModel.findOne({ email });
            if (!findUser) {
                return { success: false, error: { statusCode: 404, msg: "User not found" } };
            } else {
                const passwordValidation = await comparePassword(password, findUser.password);
                if (passwordValidation) {
                    return { success: true, res: findUser };
                } else {
                    return { success: false, error: { statusCode: 404, msg: "Wrong Password" }, };
                }
            }
        } catch (err) {
            return { success: false, error: { statusCode: 400, msg: err } };
        }
    }


}