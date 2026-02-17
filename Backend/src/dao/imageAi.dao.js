import imageAiModel from "../model/imageAi.model.js"






export async function createImageAi(data) {

    const {url, aiText, user } = data



    return await imageAiModel.create({
        image: url,
        aiText,
        user,
    })

}