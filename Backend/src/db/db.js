import mongoose from "mongoose";
import config from "../config/config.js";



function connectDB(){
    mongoose.connect(config.MONGODB_URL).then(()=>{
        console.log("server connected to database");
    }).catch((err)=>{
        console.log("error in database", err);
        
    })
}

export default connectDB
