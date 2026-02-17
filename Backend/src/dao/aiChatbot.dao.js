import chatbotModel from "../model/aiChatbot.model.js"






export async function createChatbot(data){
    const {user,inputText,aiText,sessionId} = data

    return await chatbotModel.create({
        user,
        inputText,
        aiText,
        sessionId
    })
}


export async function findChat(query){
    const {user,sessionId} = query

    return await chatbotModel.find({
        user,
        sessionId
    }).sort({ createdAt : 1})
}