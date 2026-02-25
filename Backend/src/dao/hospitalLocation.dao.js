import locationModel from "../model/hospitalLocation.js";

export async function createLocation(data) {
  const {
    type,
    latitude,
    longitude,
    name,
    addressText,
    addressLatitude,
    addressLongitude,
    distance,
    externalId
  } = data;

  return await locationModel.create({
    location: {
      type,
      coordinates: {
        latitude,
        longitude,
      },
    },
    name,
    address: {
      latitude: addressLatitude,
      longitude: addressLongitude
    },
    addressText,
    distance,
    externalId
  });
}

// ✅ Find One Location
export async function findOneLocation(query) {
  return await locationModel.findOne(query);
}

// ✅ Find Multiple Locations
export async function findLocations(query) {
  return await locationModel.find(query);
}

// ✅ Update Location
export async function updateLocation(query, updateData) {
  return await locationModel.findOneAndUpdate(
    query,
    updateData,
    { new: true }
  );
}

// ✅ Delete Location
export async function deleteLocation(query) {
  return await locationModel.findOneAndDelete(query);
}