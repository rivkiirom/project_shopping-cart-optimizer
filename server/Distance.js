//node js חישוב המרחקים של החנויות מהמשתמש ב
const axios = require('axios');

async function findNearestStore(userAddress, stores) {
  const userLocation = await getLocationFromAddress(userAddress);
  let nearestStore = null;
  let nearestDistance = null;

  for (const store of stores) {
    const storeLocation = await getLocationFromAddress(store.address);
    const distance = getDistance(userLocation, storeLocation);

    if (!nearestDistance || distance < nearestDistance) {
      nearestStore = store;
      nearestDistance = distance;
    }
  }
  return nearestStore;
}

async function getLocationFromAddress(address) {
  try {
    const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw`);
    const location = response.data.results[0].geometry.location;
    return location;
  } catch (error) {
    console.error(error);
  }
}

function getDistance(location1, location2) {
  const R = 6371e3;
  const φ1 = location1.lat * Math.PI/180;
  const φ2 = location2.lat * Math.PI/180;
  const Δφ = (location2.lat-location1.lat) * Math.PI/180;
  const Δλ = (location2.lng-location1.lng) * Math.PI/180;

  const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
          Math.cos(φ1) * Math.cos(φ2) *
          Math.sin(Δλ/2) * Math.sin(Δλ/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

  const distance = R * c;
  return distance;
}

//עוד משהו

const request = require('request');

const apiEndpoint = 'https://example.com/api/locations';

// Your current location
const myLat = 37.7749;
const myLon = -122.4194;

// The maximum distance from your location in kilometers
const maxDistance = 10;

request(apiEndpoint, function(error, response, body) {
  if (!error && response.statusCode == 200) {
    const locations = JSON.parse(body);

    // Filter the locations to only include those within the given radius
    const nearbyLocations = locations.filter(function(location) {
      const distance = calculateDistance(myLat, myLon, location.latitude, location.longitude);
      return distance <= maxDistance;
    });

    console.log(nearbyLocations);
  }
});