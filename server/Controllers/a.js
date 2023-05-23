// const axios = require('axios');
// const ShoppingCart = require('../models/ShoppingCartUserModel');
// const Branches = require('../models/BranchessModel');

// //קבלת סל הקניות מהמשתמש
// const addShoppingCart = async (obj) => {
//     console.log(obj)
//    const shoppingCart = obj;
//    const address = shoppingCart.location;
//    console.log(address)
//     getCoordinates(address)
//     .then((coordinates) => {
//         console.log('Coordinates:', coordinates);
//     })
//     .catch((error) => {
//         console.error('Error:', error);
//     });
//    optimizePurchase(shoppingCart);
// };
// //פונקציה שמקבלת עיר ומחזירה את הקורדנאטיות של העיר
// async function getCoordinates(address) {
//     const apiKey = 'AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw'; 
//     const geocodingUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;

//     try {
//         const response = await axios.get(geocodingUrl);
//         const { results } = response.data;

//         if (results.length > 0) {
//             const { lat, lng } = results[0].geometry.location;
//             return { latitude: lat, longitude: lng };
//         } else {
//             throw new Error('No results found');
//         }
//     } catch (error) {
//         console.error('Error retrieving coordinates:', error.message);
//         throw error;
//     }
// }

// const address=''
// const productsInRange = []; // מערך שבו נאסוף את המוצרים שנמצאים בטווח המתאים
// //פונקציה שמקבלת מיקום נוכחי בקורדנאטיות וכן טווח חיפוש
// async function getProductsInRange(address, range) {
// // פונקציה לחישוב מרחק בין שני נקודות על פי קורדינטות
// async function calculateDistance(location1, location2) {
//         const apiKey = 'AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw'; // מפתח ה- API של גוגל
//         const url = `https://maps.googleapis.com/maps/api/distancematrix/json?units=metric&origins=${location1.lat},${location1.lng}&destinations=${location2.lat},${location2.lng}&key=${apiKey}`;

//         try {
//             const response = await axios.get(url);
//             const distance = response.data.rows[0].elements[0].distance.value;
//             return distance;
//         } catch (error) {
//             console.error('Error calculating distance:', error);
//             throw error;
//         }
// }
// try {
//         const network = await Branches.findOne({}); // נשמתש בפונקציה findOne כדי לקבל את רשת המוצרים    
//         console.log(network)     
//         // העברה על הסניפים ברשת
//         //עבור כל רשת את כל הסניפים שלה
//         network.branchSchema.forEach((branch) => {
//             // העברה על המוצרים בסל הקניות 
//             shoppingCart.products.forEach((product) => {
//                 // בדיקה אם המוצר נמצא בטווח המתאים
//                 const distance = calculateDistance(address, branch.coordinates)
//                 if (distance <= range) {
//                     productsInRange.push({
//                         name: product.name,
//                         distance: distance,
//                         location: branch.address,
//                         coordinates: branch.coordinates,
//                         price: product.price, // הוספת השדה של המחיר
//                     });
//                 }
//             });
//         });
//         return productsInRange;
// } catch (err) {
//         console.error(err);
//         return [];
// }
// }

// //ליצור מטריצה
// //למלא אותו בנתונים-אם זה מטריצה- כל שורה מייצגת מוצר מהרשימת קניות וכל עמודה חנות אחרת שנמצאת בטווח
// // יצירת מטריצה ריקה
// const matrix = []; // מטריצה ריקה עבור התוצאה הסופית

// function createMatrix(productsInRange) {
//     //מיקומים
//     const stores = [...new Set(productsInRange.map(product => product.location))];
//     const productList=[...new Set(productsInRange.map(product => product.name))]

//     stores.forEach(store => {
//         const productsInStore = productsInRange.filter(product => product.location === store);
//         // const productsInStore = productsInRange.filter(product => product.location === store);
//         const cheapestPrice = Math.min(...productsInStore.map(product => product.price));

//         const storeRow = productsInStore.map(product => {
//             return {
//                 price: product.price,
//                 flag: product.price === cheapestPrice ? true : false
//             };
//         });

//         matrix.push(storeRow); // הוספת שורת החנות למטריצה
//     });
//     const distanceRow = productsInRange.map(product => {
//         const distance = product.distance; // נגישות לשדה המרחק בכל אובייקט
//         return distance;
//     });

//     matrix.push(distanceRow); // הוספת שורת המרחקים למטריצה

//     return matrix; // מחזירים את המטריצה הסופית
// }
// // פונקציה למציאת המחירים הזולים ביותר לכל מוצר
// function getCheapestPrices() {
//     const cheapestPrices = [];

//     for (let i = 0; i < matrix.length; i++) {
//         let minPrice = Infinity;
//         for (let j = 0; j < matrix[i].length; j++) {
//             const price = matrix[i][j].price;
//             if (price < minPrice) {
//                 minPrice = price;
//             }
//         }
//         cheapestPrices.push(minPrice);
//     }

//     return cheapestPrices;
// }
// // פונקציה לחישוב סכום הקניה הראשונית
// function sumInitialPurchase(cheapestPrices) {
//     let sum = 0;
//     for (let i = 0; i < cheapestPrices.length; i++) {
//         sum += cheapestPrices[i];
//     }
//     return sum;
// }
// // פונקציה לספירת כמות המוצרים בכל עמודה (חנות)
// function countProductsInStores() {
//     const productsCount = [];

//     for (let j = 0; j < matrix[0].length; j++) {
//         let count = 0;
//         for (let i = 0; i < matrix.length; i++) {
//             if (matrix[i][j].price > 0) {
//                 count++;
//             }
//         }
//         productsCount.push(count);
//     }

//     return productsCount;
// }
// // פונקציה למציאת החנות עם המעט מוצרים
// function findMinProductsStore(productsCount) {
//     let minProducts = Infinity;
//     let minProductsIndex = -1;

//     for (let i = 0; i < productsCount.length; i++) {
//         if (productsCount[i] < minProducts) {
//             minProducts = productsCount[i];
//             minProductsIndex = i;
//         }
//     }

//     return minProductsIndex;
// }
// // פונקציה למציאת החנות הבאה עם ההפרש הכי קטן
// function findNextStore(matrix, currentStore, visitedStores) {
//     const distances = matrix[matrix.length - 1];

//     let minDistance = Infinity;
//     let nextStore = -1;

//     for (let j = 0; j < distances.length; j++) {
//         if (j !== currentStore && !visitedStores.includes(j)) {
//             const distance = distances[j].price;
//             if (distance < minDistance) {
//                 minDistance = distance;
//                 nextStore = j;
//             }
//         }
//     }

//     return nextStore;
// }
// // פונקציה המחשבת משקל העלות עם משקל המרחק
// function calculateWeight(price, distance, priceWeight, distanceWeight) {
//     return price * priceWeight + distance * distanceWeight;
// }
// // פונקציה הראשית למימוש הפעולות המבוקשות
// function optimizePurchase(shoppingCart) {
//     const priceWeight='', distanceWeight='';
//     getProductsInRange(address, shoppingCart.distance)
//     const matrix = createMatrix(productsInRange); // יצירת המטריצה באמצעות הפונקציה
//     const cheapestPrices = getCheapestPrices(); // חישוב המחיר הזול ביותר לכל מוצר על בסיס המטריצה
//     const initialPurchaseTotal = sumInitialPurchase(cheapestPrices); // חישוב סכום רכישת המוצרים המקורית
//     let currentPurchaseTotal = initialPurchaseTotal;
//     let iteration = 0;
//     let sourceStore = findMinProductsStore(countProductsInStores()); // חיפוש החנות עם המספר הכי נמוך של מוצרים
//     let destinationStore = findNextStore(sourceStore, [sourceStore]); // חיפוש החנות הבאה הכי קרובה לחנות המקורית
//     let productToMove = findProductToMove(sourceStore, destinationStore); // חיפוש המוצר המתאים להעברה

//     while (currentPurchaseTotal > initialPurchaseTotal * 1.05) { // כל עוד הסכום הנוכחי גדול מ-105% של הסכום המקורי
//         matrix = moveProduct(matrix, productToMove, sourceStore, destinationStore); // העברת המוצר לחנות היעד
//         currentPurchaseTotal = updateCurrentPurchaseTotal(currentPurchaseTotal, productToMove, sourceStore, destinationStore); // עדכון סכום הרכישה הנוכחי

//         if (iteration % 2 === 0) { // במקרה שהמספר הוא זוגי
//             sourceStore = destinationStore; // החנות המקורית משתנה להיות החנות היעד
//         }

//         destinationStore = findNextStore(sourceStore, [sourceStore]); // חיפוש החנות הבאה הכי קרובה לחנות המקורית
//         productToMove = findProductToMove(sourceStore, destinationStore); // חיפוש המוצר המתאים להעברה

//         iteration++;
//     }

//     const distances = matrix[matrix.length - 1]; // מרחק המחירים הכוללים לכל חנות
//     let totalWeight = 0;

//     for (let j = 0; j < distances.length; j++) {
//         const distance = distances[j].price; // המחיר הכולל לחנות הנוכחית
//         const storeWeight = calculateWeight(currentPurchaseTotal, distance, priceWeight, distanceWeight); // חישוב משקל החנות לפי המשקל המתאים
//         totalWeight += storeWeight; // סכום המשקל לכל החנויות
//     }

//     return {
//         matrix,
//         totalWeight
//     };
// }
// module.exports = {
//     addShoppingCart
// };
