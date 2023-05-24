const axios = require('axios');
const ShoppingCart = require('../models/ShoppingCartUserModel');
const Branches = require('../models/BranchesModel');
const productMinList = [];
const Matrrix = [];
const sumOfFirst = 0;
//קבלת סל הקניות מהמשתמש
const addShoppingCart = async (obj) => {
    console.log(obj)
    const shoppingCart = obj;
    const address = shoppingCart.location;
    const range = shoppingCart.distance;
    console.log(address)
    const coordinates = getCoordinates(address)
        .then((coordinates) => {
            console.log('Coordinates:', coordinates);
        })
        .catch((error) => {
            console.error('Error:', error);
        });
    const storeInRange = StoreInRange(coordinates, range); // מערך שבו נאסוף את המוצרים שנמצאים בטווח המתאים
    CreateMatrix(storeInRange, shoppingCart);//פונקציה שבונה מטריצה
};
//פונקציה שמקבלת עיר ומחזירה את הקורדנאטיות של העיר
async function getCoordinates(address) {
    const apiKey = 'AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw';
    const geocodingUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;

    try {
        const response = await axios.get(geocodingUrl);
        const { results } = response.data;

        if (results.length > 0) {
            const { lat, lng } = results[0].geometry.location;
            return { latitude: lat, longitude: lng };
        } else {
            throw new Error('No results found');
        }
    } catch (error) {
        console.error('Error retrieving coordinates:', error.message);
        throw error;
    }
}
// פונקציה לחישוב מרחק בין שני נקודות על פי קורדינטות
async function calculateDistance(location1, location2) {
    const apiKey = 'AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw'; // מפתח ה- API של גוגל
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
//בדיקה שהמוצר קיים בחנות מסוימת
function isProductAvailable(product, store) {
    store.productSchema.name.forEach((p) => {
        if (p == product) {
            return true;
        }
    });
    return false;
}
//חניות ברדיו המוגדר פונקציה שמכניסה לתוך מערך רק את ה
function StoreInRange(address, range) {
    const StoreList = [];
    // const branches = Branches.find();
    // console.log(branches);
    //const branch = Branches.findOne({}); // נשמתש בפונקציה findOne כדי לקבל את רשת המוצרים 
    //עבור כל רשת את כל הסניפים שלה
    Branches.branchSchema.forEach((branch) => {
        // בדיקה אם החנות נמצאת בטווח המתאים
        const distance = calculateDistance(address, branch.coordinates)
        if (distance <= range) {
            StoreList.push({ branch })
        }
    });
    return StoreList;
}
//פונקציה שבודקת כמה המוצר עולה בחנות מסוימת
function CostProduct(product, store) {
    store.productSchema.forEach((p) => {
        if (p.name == product.name) {
            return product.quantity * p.price;
        }
    });
}
//פונקציה שבונה מטריצה
function CreateMatrix(storeInRange, shoppingCart) {
    for (let i = 0; i < shoppingCart.length; i++) {
        for (let j = 0; j < storeInRange.length; j++) {
            //בדיקה אם המוצר קיים בחנות
            if (isProductAvailable(shoppingCart.products.name, storeInRange[j]))
                //מכניס את העלות של המוצר
                Matrrix[i][j] = CostProduct(shoppingCart.products.name, storeInRange[j]);
            else
                Matrrix[i][j] = -1;
            //שומר את המיקום הזול
            if (productMinList[j] > Matrrix[i][j])
                productMinList[j] = { i, j };
        }
    }
}
// פונקציה לחישוב סכום הקניה הראשונית
function sumInitialPurchase() {
    for (let i = 0; i < productMinList.length; i++) {
        sumOfFirst += Matrrix[productMinList[i].i][productMinList[i].j]
    }
}

// פונקציה לספירת כמות המוצרים בכל עמודה (חנות)

// פונקציה למציאת החנות עם המעט מוצרים

// פונקציה למציאת החנות הבאה עם ההפרש הכי קטן

// פונקציה המחשבת משקל העלות עם משקל המרחק

// פונקציה הראשית למימוש הפעולות המבוקשות

module.exports = {
    addShoppingCart
};