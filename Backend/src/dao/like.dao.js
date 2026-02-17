import likeModel from "../model/like.model.js";



export async function createLike({ user, hospitalLocation }) {
    const like = await likeModel.create({ 
        user, 
        hospitalLocation });
    return like;
}

export async function isLikeExists({ user, hospitalLocation }) {
    const like = await likeModel.findOne({
        user, hospitalLocation
    })

    return like;
}

export async function deleteLike({ user, hospitalLocation }) {
    await likeModel.findOneAndDelete({ user, hospitalLocation })
}