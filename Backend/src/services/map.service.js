
import axios from "axios";
import config from "../config/config.js";

const TOMTOM_API_KEY = config.TOMTOM_API_KEY; 
const RADIUS_IN_METERS = 30000;
const LIMIT = 12;

export async function fetchNearbyLocations(latitude, longitude) {

  if (!latitude || !longitude) {
    throw new Error("Latitude and Longitude are required");
  }

  const tomTomUrl = `https://api.tomtom.com/search/2/nearbySearch/.json?key=${TOMTOM_API_KEY}&lat=${latitude}&lon=${longitude}&radius=${RADIUS_IN_METERS}&limit=${LIMIT}&categorySet=7321,7326,9373`;

  const response = await axios.get(tomTomUrl);

  const results = response.data.results;

  if (!results || results.length === 0) {
    throw new Error("Locations not found");
  }

  // Format response
  const locations = results.map(result => ({
    name: result.poi?.name || "N/A",

    address: [
      result.address?.streetNumber,
      result.address?.streetName,
      result.address?.municipalitySubdivision,
      result.address?.municipality,
      result.address?.countrySubdivisionName,
      result.address?.postalCode,
    ]
      .filter(Boolean)
      .join(", "),

    distance: `${(result.dist / 1000).toFixed(1)} km`,

    phone: result.poi?.phone || "N/A",

    latitude: result.position?.lat,
    longitude: result.position?.lon,

    id: result.id
  }));

  return {
    message: "Locations fetched successfully",
    count: locations.length,
    locations
  };
}
