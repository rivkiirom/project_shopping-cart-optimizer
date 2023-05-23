// const axios = require('axios');

// async function calculateDistance(userLocation, storeLocation) {
//     const url = `https://maps.googleapis.com/maps/api/distancematrix/json?units=imperial&origins=${userLocation}&destinations=${storeLocation}&AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw`;
//     const { data } = await axios.get(url);
  
//     // Checking if the response contains a valid route
//     if (data.rows && data.rows.length > 0 && data.rows[0].elements && data.rows[0].elements.length > 0) {
//       const distance = data.rows[0].elements[0].distance.value;
//       return distance;
//     } else {
//       throw new Error('No valid route found');
//     }
//   }
// async function myFunction() {
//     const userLocation = '37.773972,-122.431297'; // New York City
//     const storeLocation =  '37.774785,-122.455123'; // London
//     const distance = await calculateDistance(userLocation, storeLocation);
//     console.log(distance); // Output: 3465
//   }
  
//   myFunction();
//   module.exports = {
//     myFunction
//   };
//{
//הפלט שקיבלת מציג את המרחק והזמן הנדרשים לנסיעה בין שני מיקומים, עם רשימת הצעדים המפורטים למסלול המומלץ לפי סדר כתובות. 
// const config=require('../Key');
// const googleMapsClient = require('@google/maps');
// const client = googleMapsClient.createClient({
//     key: config.googleMapsApiKey   
//   });

// const shortest_distance = (origin = '37.773972,-122.431297', destination = '37.774785,-122.455123') => {
//       client.directions(
//         {
//           origin: origin,
//           destination: destination,
//         },
//         (err, response) => {
//           if (err) {
//             console.error(err);
//           } else {
//             const distance = response.json.routes[0].legs[0].distance.text;
//             const duration = response.json.routes[0].legs[0].duration.text;
//             console.log('Distance:', distance);
//             console.log('Duration:', duration);
//           }
//         }
//       );
// }

// const shortest_Route = (origin = 'San Francisco, CA', destination = 'Los Angeles, CA') => {
// client.directions(
//   {
//     origin: origin,
//     destination: destination,
//     optimize: true, // Enables route optimization for the shortest path
//   },
//   (err, response) => {
//     if (err) {
//       console.error(err);
//     } else {
//       const route = response.json.routes[0];
//       const legs = route.legs;
//       const distance = route.legs.reduce((total, leg) => total + leg.distance.value, 0);
//       const duration = route.legs.reduce((total, leg) => total + leg.duration.value, 0);

//       console.log('Distance:', distance + ' meters');
//       console.log('Duration:', duration + ' seconds');

//       // Retrieve the optimized waypoint order
//       const waypointOrder = route.waypoint_order;
//       console.log('Optimized Waypoint Order:', waypointOrder);

//       // Display each step of the route
//       console.log('Steps:');
//       legs.forEach((leg, legIndex) => {
//         leg.steps.forEach((step, stepIndex) => {
//           console.log(`Leg ${legIndex + 1}, Step ${stepIndex + 1}: ${step.html_instructions}`);
//         });
//       });
//     }
//   }
// );
// }
// //}
// //{
// //פונקציית חישוב משקל:
// function calculateWeight(distance, cost) {
//     return distance * cost;
//   }
// // קריאה לפונקציה בשם
// const weight = calculateWeight(10, 0.5);
// console.log('w=',weight); // פלט: 5
// // הקצאת הפונקציה למשתנה וקריאה למשתנה
// const calculate = calculateWeight;
// const weight2 = calculate(20, 0.25);
// console.log('w2',weight2);// פלט: 5
// //}

//{
//פונקציה שמקבלת את שם העיר ומחזירה את הקואורדינטות שלה. הנה דוגמה לפונקציה כזו
// const opencage = require('opencage-api-client');

// async function getCityCoordinates(city) {
//   const results = await opencage.geocode({ q: city });
//   const coordinates = results.results[0].geometry;
//   return coordinates;
// }
// async function getShoppingCart(city) {
//   const shoppingCart = await ShoppingCart.findOne({ city });
//   const coordinates = await getCityCoordinates(city);
//   shoppingCart.coordinates = coordinates;
//   return shoppingCart;
// }
//}
// module.exports = {shortest_distance, shortest_Route};