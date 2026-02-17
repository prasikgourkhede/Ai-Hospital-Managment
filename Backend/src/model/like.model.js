import mongoose from "mongoose";


const likeSchema = new mongoose.Schema({
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            // required: true
        },
        hospitalLocation: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "HospitalLocation",
            // required: true
        }
    })
    
    const likeModel = mongoose.model("Like", likeSchema);
    
    export default likeModel;