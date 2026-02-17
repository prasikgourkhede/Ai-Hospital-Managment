import mongoose from "mongoose";



const imageAiSchema = new mongoose.Schema({
    image  : {
        type : String,
        trim: true
    },
    aitext : {
        type: String,
        trim: true
    },
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
    }
})

const imageAiModel = mongoose.model("ImageAi", imageAiSchema);

export default imageAiModel;