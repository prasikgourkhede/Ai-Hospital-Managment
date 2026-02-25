import { createUser, findOneUser } from "../dao/auth.dao.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import config from "../config/config.js"


export async function registerUserController(req,res){
    const {username,email,password} = req.body

    const isUserExist = await findOneUser({
       $or : [
        {username},
        {email}
       ]
    })
    if(isUserExist){
        res.status(400).json({
            message: "User already exsit"
        })
    }
    const hashPassword = await bcrypt.hash(password, 10)

    const user = await createUser({
        username,
        email,
        password:hashPassword
    })
    const token = await jwt.sign({_id:user._id}, config.JWT_SECRET_KEY)
    res.cookie("token",token)


    return res.status(201).json({
        message: "User registered successfully",
        user:{
            id:user._id,
            username,
            email
        },
        token
    })
}


export async function loginUsercontroller(req,res){
    const {username,email,password} = req.body;

    const user = await findOneUser({
        $or: [{username},{email}]
    })
    if(!user){
        return res.status(400).json({
            message: "Invalid Credential"
        })
        
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid Credential"
        })
    }
    const token = await jwt.sign({_id:user._id},config.JWT_SECRET_KEY);
    res.cookie("token", token)

    return res.status(200).json({
        message: "User login successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        },
        token
    })
}