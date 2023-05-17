// const axios = require('axios');

// async function findNearestStore(userAddress, stores) {
//   const userLocation = await getLocationFromAddress(userAddress);
//   let nearestStore = null;
//   let nearestDistance = null;

//   for (const store of stores) {
//     const storeLocation = await getLocationFromAddress(store.address);
//     const distance = getDistance(userLocation, storeLocation);

//     if (!nearestDistance || distance < nearestDistance) {
//       nearestStore = store;
//       nearestDistance = distance;
//     }
//   }

//   return nearestStore;
// }

// async function getLocationFromAddress(address) {
//   try {
//     const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=YOUR_API_KEY`);
//     const location = response.data.results[0].geometry.location;
//     return location;
//   } catch (error) {
//     console.error(error);
//   }
// }

// function getDistance(location1, location2) {
//   const R = 6371e3;
//   const φ1 = location1.lat * Math.PI/180;
//   const φ2 = location2.lat * Math.PI/180;
//   const Δφ = (location2.lat-location1.lat) * Math.PI/180;
//   const Δλ = (location2.lng-location1.lng) * Math.PI/180;

//   const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
//           Math.cos(φ1) * Math.cos(φ2) *
//           Math.sin(Δλ/2) * Math.sin(Δλ/2);
//   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

//   const distance = R * c;
//   return distance;
// }










//חישוב מרחק ממקום למקום
const PORT = 8080;

const googleMapsClient = require('@google/maps').createClient({
  key: 'AIzaSyCJ1LaadHpBJNczWU3ChNBpzSLOSmaVB9M'
});

const origin = ' תל-אביב,ישראל';
const destination = 'בני ברק ,ישראל';

googleMapsClient.distanceMatrix({
  origins: [origin],
  destinations: [destination],
  mode: 'driving',
  units: 'metric'
}, (err, response) => {
  if (err) {
    console.log(err);
    return;
  }
  
  const distance = response.json.rows[0].elements[0].distance.value;
  console.log(`The distance between ${origin} and ${destination} is ${distance} meters.`);
});

// module.exports = {}

// const PORT = 8080;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
// console.log('err');
//   const googleMapsClient = require('@google/maps').createClient({
//     key: 'AIzaSyBLLAGwPQ-ENBoZfXKlMhSoMrQMbydWQ0U',
//     Promise: Promise
//   });
  
//   googleMapsClient.distanceMatrix({
//     origins: ['San Francisco CA'],
//     destinations: ['Los Angeles CA'],
//     units:  'imperial'
//   }).asPromise()
//     .then((response) => {
//       console.log(response.json.rows[0].elements[0].distance.text);
//     })
//     .catch((err) => {
//       console.log(err);
//     });