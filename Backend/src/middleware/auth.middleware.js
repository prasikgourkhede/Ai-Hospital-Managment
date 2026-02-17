import jwt from "jsonwebtoken"
import config from "../config/config.js";
import { findOneUser } from "../dao/auth.dao.js";



export async function authMiddleware(req,res,next){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Unauthorized access,Login first."
        })
    }
    try{
        const decode = jwt.verify(token, config.JWT_SECRET_KEY)
        const user = await findOneUser({_id:decode._id})
        req.user = user
        next()
    }catch(error){
        return res.status(401).json({
            message: "Invalid credential , login again."
        })
    }

}
