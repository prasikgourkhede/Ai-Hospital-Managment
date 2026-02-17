import mongoose from "mongoose";


const chatbotSchema = new mongoose.Schema({
    user : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        trim: true,
        unique: true
    },
    inputText:{
        type: String,
        trim: true
    },
    aiText: {
        type: String,
        trim: true
    },
    sessionId: {
        type: String,
        unique: true
    }
})

const chatbotModel = mongoose.model("AiText", chatbotSchema);

export default chatbotModel;