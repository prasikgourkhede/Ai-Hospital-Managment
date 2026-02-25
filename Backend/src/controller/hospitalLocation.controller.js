import { fetchNearbyLocations } from "../services/map.service.js";
import { createLocation, findOneLocation } from "../dao/hospitalLocation.dao.js";
import { createLike, deleteLike, isLikeExists } from "../dao/like.dao.js";

export async function findNearbyLocationsController(req, res) {
  try {
    const { latitude, longitude } = req.body;

    const data = await fetchNearbyLocations(latitude, longitude);

    const savedLocations = await Promise.all(
      data.locations.map(async (loc) => {

        const isExist = await findOneLocation({ externalId: loc.id });

        // If exists, just return existing record (NO res here)
        if (isExist) return isExist;

        return await createLocation({
          externalId: loc.id,
          name: loc.name,
          addressText: loc.address,
          addressLatitude: loc.latitude,
          addressLongitude: loc.longitude,
          distance: parseFloat(loc.distance),
          location: {
            type: "Point",
            coordinates: [
              loc.latitude,
              loc.longitude
            ]
          }
        });
      })
    );

    return res.status(201).json({
      message: "Nearby locations processed successfully",
      count: savedLocations.length,
      locations: savedLocations
    });

  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}





export async function createLikeController(req, res) {
  const { hospitalLocation } = req.body
  const user = req.user

  const isLikeAlreadyExists = await isLikeExists({ user: user._id, hospitalLocation })

  if (isLikeAlreadyExists) {
      await deleteLike({ user: user._id, hospitalLocation })
      await incrementLikeCount(hospitalLocation, -1)
      return res.status(200).json({
          message: "Like removed successfully",
          isLiked: false,
      })
  }

  await incrementLikeCount(hospitalLocation, 1)

  const like = await createLike({ 
    user: user._id, 
    hospitalLocation })

 return res.status(201).json({
      message: "hospitalLocation liked successfully",
      like,
      isLiked: true
  })

}