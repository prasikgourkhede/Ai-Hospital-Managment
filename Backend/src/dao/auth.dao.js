import userModel from "../model/auth.model.js";



export async function createUser(data){
    return await userModel.create(data)
}

export async function findOneUser(query){
    return await userModel.findOne(query)
}

export async function findUser(query){
    return await userModel.find(query)
}