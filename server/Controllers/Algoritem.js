const axios = require('axios');
 const ShoppingCart = require('../Models/shoppingCartModel'); // הכתיבה של המודל
//  const Branches = require('../Models/branchesModel'); // הכתיבה של המודל

//{
// לשלוח פה  את המיקום ואת הטווח לפונקציה שמחזירה את כל החנויות שבטווח הזה לתוך המשתנה stores
async function getStoresInRange(location, range) {
  const apiKey = 'AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw';
      const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${location}&radius=${range}&type=store&key=${apiKey}`;
    
      try {
        const response = await axios.get(url);
        const stores = response.data.results.map(store => {
          const distance = getDistance(location, store.geometry.location);
          return {
            name: store.name,
            location: store.geometry.location,
            distance: distance,
          };
        });
        return stores;
      } catch (error) {
        console.error(error);
      }
    }
    
    function getDistance(location1, location2) {
      const [lat1, lng1] = location1.split(',').map(parseFloat);
      const [lat2, lng2] = [location2.lat, location2.lng];
      const R = 6371; // Earth's radius in kilometers
      const dLat = deg2rad(lat2 - lat1);
      const dLng = deg2rad(lng2 - lng1);
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const distance = R * c;
      return distance;
    }
    
    function deg2rad(deg) {
      return deg * (Math.PI/180);
    }

async function myFunction() {
  const location = '37.7749,-122.4194'; // San Francisco, CA
  const range = 5000; // 5 kilometers

  const stores = await getStoresInRange(location, range);
  console.log(stores);
}
myFunction();
//}

//{
//למלא אותו בנתונים-אם זה מטריצה- כל שורה מייצגת מוצר מהרשימת קניות וכל עמודה חנות אחרת שנמצאת בטווח
function createMatrix(storesData, foodProducts, distances) {
  const matrix = [];

  // מציג את מחירי המוצרים בכל חנות ואם זה המחיר הזול ביותר
  for (let i = 0; i < foodProducts.length; i++) {
    const row = [];
    for (let j = 0; j < storesData.length; j++) {
      const store = storesData[j];
      const productPrice = store.prices[foodProducts[i]];
      const isCheapest = isCheapestPrice(storesData, foodProducts[i], productPrice);
      const field = { price: productPrice, isCheapest: isCheapest };
      row.push(field);
    }
    matrix.push(row);
  }

  // מציג את מרחקי כל חנות ממקום האחסון האחרון
  const distancesRow = [];
  for (let i = 0; i < storesData.length; i++) {
    const distance = distances[i];
    distancesRow.push(distance);
  }
  matrix.push(distancesRow);

  return matrix;
}
// בודק אם המחיר הוא הזול ביותר מבין החנויות
function isCheapestPrice(storesData, foodProduct, price) {
  for (let i = 0; i < storesData.length; i++) {
    const store = storesData[i];
    if (store.prices[foodProduct] < price) {
      return false;
    }
  }
  return true;
}
// דוגמה לשימוש בפונקציה
const storesData = [
  {
    name: 'רמי לוי',
    prices: {
      'תפו"א': 10,
      'חלב': 6,
      'קורנפלקס': 8
    }
  },
  {
    name: 'ויקטורי',
    prices: {
      'תפו"א': 12,
      'חלב': 5,
      'קורנפלקס': 9
    }
  },
  {
    name: 'שופרסל',
    prices: {
      'תפו"א': 9,
      'חלב': 7,
      'קורנפלקס': 10
    }
  }
];
const foodProducts = ['תפו"א', 'חלב', 'קורנפלקס'];
const distances = [5, 3, 7];
const matrix = createMatrix(storesData, foodProducts, distances);
console.log(matrix);
//}
const shoppingCart={}
const insertData=(listOfUserProduct,location,range)=>{
 

// פונקציה לקריאת נתונים ממסד הנתונים עבור מוצר ספציפי לפי ה-id
const getShoppingCartDataById = async (id) => {
  try {
     shoppingCart = await ShoppingCart.findById(id); // מציאת המוצר לפי ה-id

    if (!shoppingCart) {
      console.log('Shopping cart not found');
      return;
    }
  } catch (error) {
    console.error('Error fetching shopping cart data:', error);
  }
};
//לשלוח לפונקציה שמחזירה לי את ה id
const productId = 'your-product-id'; // ה-id של המוצר שברצונך למצוא

getShoppingCartDataById(productId);
//פונקציה שמקבלת את שם העיר ומחזירה את הקואורדינטות שלה. הנה דוגמה לפונקציה כזו
const opencage = require('opencage-api-client');

async function getCityCoordinates(city) {
  const results = await opencage.geocode({ q: city });
  const coordinates = results.results[0].geometry;
  return coordinates;
}
async function getShoppingCart(city) {
  const shoppingCart = await ShoppingCart.findOne({ city });
  const coordinates = await getCityCoordinates(city);
  shoppingCart.coordinates = coordinates;
  return shoppingCart;
}

  // לשלוח פה  את המיקום ואת הטווח לפונקציה שמחזירה את כל החנויות שבטווח הזה לתוך המשתנה stores
  //{
  // async function getStoresInRange(entryLocation, range) {
  //   try {
  //     const network = await Branches.find({
  //       'branches.coordinates': {
  //         $nearSphere: {
  //           $geometry: {
  //             type: 'Point',
  //             coordinates: [entryLocation.lng, entryLocation.lat]
  //           },
  //           $maxDistance: range // מרחק מרבי (במטרים)
  //         }
  //       }
  //     });
  
  //     if (network) {
  //       const stores = [];
  //       network.forEach(network => {
  //         network.branches.forEach(branch => {
  //           const storesInBranch = branch.products.filter(product => product.name === 'Store');
  //           stores.push(...storesInBranch);
  //         });
  //       });
  //       return stores;
  //     } else {
  //       return [];
  //     }
  //   } catch (err) {
  //     console.error(err);
  //   }
  // }
  const productsInRange = []; // מערך שבו נאסוף את המוצרים שנמצאים בטווח המתאים
  async function getProductsInRange(entryLocation, range) {
    // פונקציה לחישוב מרחק בין שני נקודות על פי קורדינטות
      const axios = require('axios');

async function calculateDistance(location1, location2) {
  const apiKey = 'YOUR_API_KEY'; // מפתח ה- API של גוגל
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?units=metric&origins=${location1.lat},${location1.lng}&destinations=${location2.lat},${location2.lng}&key=${apiKey}`;

  try {
    const response = await axios.get(url);
    const distance = response.data.rows[0].elements[0].distance.value;
    return distance;
  } catch (error) {
    console.error('Error calculating distance:', error);
    throw error;
  }
}
  
    try {
      const network = await Branches.findOne({}); // נשמתש בפונקציה findOne כדי לקבל את רשת המוצרים          
      // עבירה על הסניפים ברשת
              network.branches.forEach((branch) => { 
                 // עבירה על המוצרים בסניף הנוכחי

                shoppingcart.products.forEach((product) => { 
                    // בדיקה אם המוצר נמצא בטווח המתאים
                  if (calculateDistance(entryLocation, branch.coordinates) <= range) {
                    productsInRange.push({
                      name: product.name,
                      location: branch.address,
                      coordinates: branch.coordinates,
                      price: product.price, // הוספת השדה של המחיר
                    });
                  }
                });
              });
              return productsInRange;
            } catch (err) {
              console.error(err);
              return [];
            }
          }
  //פונקציה שמקבלת את שם העיר ומחזירה את הקואורדינטות שלה. הנה דוגמה לפונקציה כזו
  //לשלוח רק את המיקום הנוכחי
  const entryLocation = getShoppingCart(shoppingCart)
   
  // const range = shoppingCart; // טווח המרחק במטרים
  
  getStoresInRange(entryLocation, range)
    .then(stores => {
      console.log(stores);
    })
    .catch(err => {
      console.error(err);
    });
//}
  
//ליצור מטריצה
//למלא אותו בנתונים-אם זה מטריצה- כל שורה מייצגת מוצר מהרשימת קניות וכל עמודה חנות אחרת שנמצאת בטווח
// להוסיף שורה במטריצה של המרחק של החנות
//כל שדה במטריצה מורכב ממחיר ומדגל האם הוא המחיר הזול ביותר מבין החנויות
// פונקציה ליצירת המטריצה מנתוני החנויות
function createMatrix(storesData) {
  const products = storesData.products;
  const stores = storesData.stores;

  const matrix = [];

  for (let i = 0; i < products.length; i++) {
    const row = [];
    for (let j = 0; j < stores.length; j++) {
      row.push({
        price: stores[j].prices[i],
        isCheapest: false,
      });
    }
    matrix.push(row);
  }

  return matrix;
}
createMatrix(productsInRange) 
//לסכום את כל סכום הקניה הראשונית 
//לסכום לכל עמודה (חנות ) כמה מוצרים יש בה וגם כמה יוצא בכל חנות הקניה של המוצרים
//להתחיל מהחנות שיש בה הכי קצת מוצרים  ולנסות להעביר  לחנות אחרת עם ההפרש הכי קטן
//ככה עד שסכום הקניה מתייק ב5% מהסכום הראשוני
//לשלוח את רשימת החנויות למסלול הקצר ביותר
//להציג למשתמש מפה/ או את סדר החנויות ואיזה מוצרים באיזה חנות
}
//פונקציה שמחזירה מרחק בין 2 מקומות בעזרת התממשקות לגוגל מטריקס
//{
  
// לשלוח פה  את המיקום ואת הטווח לפונקציה שמחזירה את כל החנויות שבטווח הזה לתוך המשתנה stores
//ליצור מטריצה
//למלא אותו בנתונים-אם זה מטריצה- כל שורה מייצגת מוצר מהרשימת קניות וכל עמודה חנות אחרת שנמצאת בטווח
// להוסיף שורה במטריצה של המרחק של החנות
//כל שדה במטריצה מורכב ממחיר ומדגל האם הוא המחיר הזול ביותר מבין החנויות
//לסכום את כל סכום הקניה הראשונית 
//לסכום לכל עמודה (חנות ) כמה מוצרים יש בה וגם כמה יוצא בכל חנות הקניה של המוצרים
//להתחיל מהחנות שיש בה הכי קצת מוצרים  ולנסות להעביר  לחנות אחרת עם ההפרש הכי קטן
//ככה עד שסכום הקניה מתייק ב5% מהסכום הראשוני
//לשלוח את רשימת החנויות למסלול הקצר ביותר
//להציג למשתמש מפה/ או את סדר החנויות ואיזה מוצרים באיזה חנות

//פונקציה שמחזירה מרחק בין 2 מקומות בעזרת התממשקות לגוגל מטריקס
//{
async function getStoreDistances(origin, stores) {
  const apiKey = 'YOUR_API_KEY'; // החלף עם מפתח ה- API של Google Maps שלך
  const origins = `${origin.lat},${origin.lng}`; // מקור הנקודה
  const destinations = stores.map(store => `${store.lat},${store.lng}`).join('|'); // יעדי הנקודות
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?units=metric&origins=${origins}&destinations=${destinations}&key=${apiKey}`; // כתובת ה- URL של ה- API
  try {
    const response = await axios.get(url); // שליחת בקשת GET לכתובת ה- URL
    if (response.data.status === 'OK') { // בדיקת התשובה
      const distances = response.data.rows[0].elements.map((element, index) => {
        return {
          store: stores[index],
          distance: element.distance.value, 
          duration: element.duration.value //משך זמן משוער
        };
      });
      return distances; // החזרת מערך של המרחקים
    } else {
      console.error(`Error: ${response.data.status}`); // שגיאה במקרה שהתשובה לא תקינה
      return null;
    }
  } catch (error) {
    console.error(`Error: ${error.message}`); // שגיאה במקרה שקרתה שגיאה בזמן הבקשה
    return null;
  }
}
const origin = { lat: 37.7749, lng: -122.4194 }; // San Francisco, CA
const stores = [
  { name: 'Store A', lat: 37.7749, lng: -122.4194 },
  { name: 'Store B', lat: 37.7749, lng: -122.4194 },
  { name: 'Store C', lat: 37.7749, lng: -122.4194 }
];

getStoreDistances(origin, stores)
  .then(distances => {
    console.log(distances);
  })
  .catch(error => {
    console.error(error);
  });
//}


function optimizePurchase(storesData, initialThreshold) {
  const matrix = createMatrix(storesData);
  const cheapestPrices = getCheapestPrices(matrix);

  // סכום הקניה הראשונית
  const initialPurchaseTotal = sumInitialPurchase(cheapestPrices);

  // סכום הקניה הנוכחי
  let currentPurchaseTotal = initialPurchaseTotal;
  let threshold = initialThreshold;

  // ספירת כמות המוצרים בכל עמודה
  const productsCount = countProductsInStores(matrix);

  // מציאת החנות עם המעט מוצרים
  let minProductsStore = findMinProductsStore(productsCount);

  // העברת מוצרים בין החנויות כדי להפחית את הסכום הקניה
  while (currentPurchaseTotal > initialPurchaseTotal * 1.05) {
    const nextStore = findNextStore(matrix, minProductsStore, cheapestPrices);
    if (!nextStore) {
      break; // אם אין עוד חנויות עם הפרש קטן, סיים את הלולאה
    }

    const product = findProductToMove(matrix, minProductsStore, nextStore);
    if (!product) {
      break; // אם אין עוד מוצרים להעביר, סיים את הלולאה
    }

    moveProduct(matrix, product, minProductsStore, nextStore);

    // עדכון המצביע של סכום הקניה הנוכחי
    currentPurchaseTotal = updateCurrentPurchaseTotal(matrix, cheapestPrices);

    // עדכון הסף להפסקת הלולאה
    threshold += 0.05 * initialPurchaseTotal;

    // עדכון החנות עם המעט מוצרים
    minProductsStore = findMinProductsStore(productsCount);
  }

  return matrix;
}

// הפונקציה optimizePurchase מקבלת את הנתונים של החנויות והסף הראשוני
// היא מבצעת את כל הפעולות המבוקשות ומחזירה את המטריצה המשופרת
// פונקציות נוספות למימוש הפונקציה:
// - createMatrix: יוצרת את המטריצה מנתוני החנויות
// - getCheapestPrices: מחזירה את המחירים הזולים ביותר לכל מוצר
// - sumInitialPurchase: מחשבת את סכום הקניה הראשונית
// - countProductsInStores: מחשבת את כמות המוצרים בכל עמודה (חנות)
// - findMinProductsStore: מוצאת את החנות עם המעט מוצרים
// - findNextStore: מוצאת את החנות הבאה עם ההפרש הכי קטן
// - findProductToMove: מוצאת את המוצר הבא להעברה
// - moveProduct: מעבירה מוצר מחנות אחת לחנות אחרת
// - updateCurrentPurchaseTotal: מעדכנת את סכום הקניה הנוכחי

// פונקציה ליצירת המטריצה מנתוני החנויות
// function createMatrix(storesData) {
//   const products = storesData.products;
//   const stores = storesData.stores;

//   const matrix = [];

//   for (let i = 0; i < products.length; i++) {
//     const row = [];
//     for (let j = 0; j < stores.length; j++) {
//       row.push({
//         price: stores[j].prices[i],
//         isCheapest: false,
//       });
//     }
//     matrix.push(row);
//   }

//   return matrix;
// }

// // פונקציה למציאת המחירים הזולים ביותר לכל מוצר
// function getCheapestPrices(matrix) {
//   const cheapestPrices = [];

//   for (let i = 0; i < matrix.length; i++) {
//     let minPrice = Infinity;
//     for (let j = 0; j < matrix[i].length; j++) {
//       const price = matrix[i][j].price;
//       if (price < minPrice) {
//         minPrice = price;
//       }
//     }
//     cheapestPrices.push(minPrice);
//   }

//   return cheapestPrices;
// }

// // פונקציה לחישוב סכום הקניה הראשונית
// function sumInitialPurchase(cheapestPrices) {
//   let sum = 0;
//   for (let i = 0; i < cheapestPrices.length; i++) {
//     sum += cheapestPrices[i];
//   }
//   return sum;
// }

// פונקציה לספירת כמות המוצרים בכל עמודה (חנות)
function countProductsInStores(matrix) {
  const productsCount = [];

  for (let j = 0; j < matrix[0].length; j++) {
    let count = 0;
    for (let i = 0; i < matrix.length; i++) {
      if (matrix[i][j].price > 0) {
        count++;
      }
    }
    productsCount.push(count);
  }

  return productsCount;
}

// פונקציה למציאת החנות עם המעט מוצרים
function findMinProductsStore(productsCount) {
  let minProducts = Infinity;
  let minProductsIndex = -1;

  for (let i = 0; i < productsCount.length; i++) {
    if (productsCount[i] < minProducts) {
      minProducts = productsCount[i];
      minProductsIndex = i;
    }
  }

  return minProductsIndex;
}

// פונקציה למציאת החנות הבאה עם ההפרש הכי קטן
function findNextStore(matrix, currentStore, visitedStores) {
  const distances = matrix[matrix.length - 1];

  let minDistance = Infinity;
  let nextStore = -1;

  for (let j = 0; j < distances.length; j++) {
    if (j !== currentStore && !visitedStores.includes(j)) {
      const distance = distances[j].price;
      if (distance < minDistance) {
        minDistance = distance;
        nextStore = j;
      }
    }
  }

  return nextStore;
}

// פונקציה למציאת המוצר הבא להעברה
function findProductToMove(matrix, sourceStore, destinationStore) {
  const sourceColumn = matrix.map((row) => row[sourceStore]);
  const destinationColumn = matrix.map((row) => row[destinationStore]);

  let maxPriceDifference = -Infinity;
  let productToMove = -1;

  for (let i = 0; i < sourceColumn.length; i++) {
    const priceDifference = Math.abs(sourceColumn[i].price - destinationColumn[i].price);
    if (priceDifference > maxPriceDifference) {
      maxPriceDifference = priceDifference;
      productToMove = i;
    }
  }

  return productToMove;
}

// פונקציה להעברת מוצר מחנות אחת לחנות אחרת
function moveProduct(matrix, productToMove, sourceStore, destinationStore) {
  const sourceRow = matrix[productToMove][sourceStore];
  const destinationRow = matrix[productToMove][destinationStore];

  destinationRow.price = sourceRow.price;
  sourceRow.price = 0;

  return matrix;
}

// פונקציה לעדכון סכום הקניה הנוכחי
function updateCurrentPurchaseTotal(currentPurchaseTotal, matrix, productToMove, sourceStore, destinationStore) {
  const sourcePrice = matrix[productToMove][sourceStore].price;
  const destinationPrice = matrix[productToMove][destinationStore].price;

  return currentPurchaseTotal - sourcePrice + destinationPrice;
}

// פונקציה המחשבת משקל העלות עם משקל המרחק
function calculateWeight(price, distance, priceWeight, distanceWeight) {
  return price * priceWeight + distance * distanceWeight;
}

// פונקציה הראשית למימוש הפעולות המבוקשות
function optimizePurchase(storesData, distanceData, priceWeight, distanceWeight) {
  const matrix = createMatrix(storesData); // יצירת מטריצת מחירים על בסיס המחירים המתאימים לכל זוג חנויות
  const cheapestPrices = getCheapestPrices(matrix); // חישוב המחיר הזול ביותר לכל מוצר על בסיס המטריצה
  const initialPurchaseTotal = sumInitialPurchase(cheapestPrices); // חישוב סכום רכישת המוצרים המקורית
  let currentPurchaseTotal = initialPurchaseTotal;
  let iteration = 0;
  let sourceStore = findMinProductsStore(countProductsInStores(matrix)); // חיפוש החנות עם המספר הכי נמוך של מוצרים
  let destinationStore = findNextStore(matrix, sourceStore, [sourceStore]); // חיפוש החנות הבאה הכי קרובה לחנות המקורית
  let productToMove = findProductToMove(matrix, sourceStore, destinationStore); // חיפוש המוצר המתאים להעברה

  while (currentPurchaseTotal > initialPurchaseTotal * 1.05) { // כל עוד הסכום הנוכחי גדול מ-105% של הסכום המקורי
    matrix = moveProduct(matrix, productToMove, sourceStore, destinationStore); // העברת המוצר לחנות היעד
    currentPurchaseTotal = updateCurrentPurchaseTotal(currentPurchaseTotal, matrix, productToMove, sourceStore, destinationStore); // עדכון סכום הרכישה הנוכחי

    if (iteration % 2 === 0) { // במקרה שהמספר הוא זוגי
      sourceStore = destinationStore; // החנות המקורית משתנה להיות החנות היעד
    }

    destinationStore = findNextStore(matrix, sourceStore, [sourceStore]); // חיפוש החנות הבאה הכי קרובה לחנות המקורית
    productToMove = findProductToMove(matrix, sourceStore, destinationStore); // חיפוש המוצר המתאים להעברה

    iteration++;
  }

  const distances = matrix[matrix.length - 1]; // מרחק המחירים הכוללים לכל חנות
  let totalWeight = 0;

  for (let j = 0; j < distances.length; j++) {
    const distance = distances[j].price; // המחיר הכולל לחנות הנוכחית
    const storeWeight = calculateWeight(currentPurchaseTotal, distance, priceWeight, distanceWeight); // חישוב משקל החנות לפי המשקל המתאים
    totalWeight += storeWeight; // סכום המשקל לכל החנויות
  }

  return {
    matrix,
    totalWeight
  };
}

