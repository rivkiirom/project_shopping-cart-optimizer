const axios = require('axios');
const ShoppingCart = require('../models/ShoppingCartUserModel');
const Branches = require('../models/BranchesModel');
let productMinList = [];//מערך מקומות במטריצה שבו המוצר הכי זול
let IndexList = [];//מערך של אינדקסים של החניות בקניה הראשונה
let Matrix = [];//מטריצה שכל עמודה זו חנות וכל שורה זה מוצר
let sumOfFirst = -1;//סכום קניה ראשונית
let sumOfsecond = -1;//סכום קניה שניה
let sumOfLast = -1;//סכום קניה שלישית
let sumProduct = []//כמה מוצרים בכל חנות
let sum = [];//סכום הקניה בכל מסלול
let storeFinal = [];
let branch_list = [];
let graph = {};
let shortDistances = [];
let columnCounts = []; //  מחיר שלהם יצירת אובייקט ריק לצורך ספירת המוצרים בכל עמודה
//פונקציה הראשית למימוש הפעולות המבוקשות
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
    const storeInRange = StoreInRange(coordinates, range); // מערך שבו נאסוף את החנויות שנמצאים בטווח המתאים
    CreateMatrix(storeInRange, shoppingCart);//פונקציה שבונה מטריצה
    sumInitialPurchase()// פונקציה לחישוב סכום הקניה הראשונית
    countProducts(0)// פונקציה לספירת כמות המוצרים בכל עמודה (חנות)
    IndexStore(0)//פונקציה שמכניסה את האינדקסים של החנויות לפי הקניה הראשונית
    sortIndexesByQuantity()// פונקציה שממינת את מערך האינדקסים מהקטן לגדול
    ReductionOfStores()// פונקציה שמצמצמת את החנויות
    if (shoppingCart.priority == 1) {//אם העדיפות היא למחיר זול
        Sum()//פונקציה שבודקת כמה יוצא בכל מסלול במטריצה של האינדקסים
        finalStoreOfPrice()//פונקציה שבודקת איזה חנויות נמצאות ב3 המסלולים
    }
    if (shoppingCart.priority == 2) {//אם העדיפות היא לחנויות קרובות
        shortDistance(coordinates)//פונקציה שבודקת כמה יוצא בכל מסלול במטריצה של האינדקסים
        finalStoreOfDistance()//פונקציה שבודקת איזה חנויות נמצאות ב3 המסלולים
    }
    Graph(coordinates)//פונקציה שבונה את הגרף
    const ShortRoute = shortRoute()//פונקצית הסוכן הנוסע מחשבת את המסלולים הקצרים
    return ShortRoute;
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
    store.products.name.forEach((p) => {
        if (p == product) {
            return true;
        }
    });
    return false;
}
//חניות ברדיו המוגדר פונקציה שמכניסה לתוך מערך רק את ה
async function StoreInRange(address, range) {
    const chain = await Branches.find();
    console.log(chain)

    //עבור כל רשת את כל הסניפים שלה
    chain.forEach((ch) => {
        ch.branches.forEach(br => {
            const distance = calculateDistance(address, br.coordinates)
            if (distance <= range) {        // בדיקה אם החנות נמצאת בטווח המתאים
                branch_list.push(br)
            }
        })
    });
}
//פונקציה שבודקת כמה המוצר עולה בחנות מסוימת
function CostProduct(product, store) {
    store.products.forEach((p) => {
        if (p.name == product.name) {
            return product.quantity * p.price;
        }
    });
}
//פונקציה שבונה מטריצה
function CreateMatrix(storeInRange, shoppingCart) {
    for (let i = 0; i < shoppingCart.products.length; i++) {
        for (let j = 0; j < storeInRange.length; j++) {
            //בדיקה אם המוצר קיים בחנות
            if (isProductAvailable(shoppingCart.products.name, storeInRange[j]))
                //מכניס את העלות של המוצר
                Matrix[i][j] = CostProduct(shoppingCart.products, storeInRange[j]);
            else
                Matrix[i][j] = -1;
        }
    }
    for (let i = 1; i < Matrix[0].length; i++) {
        const min = Matrix[i][0];
        productMinList[0][i] = [i, 0];
        for (let j = 0; j < shoppingCart.products.length; j++) {
            if (Matrix[i][j] < min && Matrix[i][j] != -1) {// ובודק שהשדה לא ריק שומר את המיקום הזול
                min = Matrix[i][j];
                productMinList[0][j] = [i, j];
            }
        }
    }
}
// פונקציה לחישוב סכום הקניה הראשונית
function sumInitialPurchase() {
    for (let i = 0; i < productMinList[0].length; i++) {
        sumOfFirst += Matrix[productMinList[0][i].i][productMinList[0][i].j]
    }
}
// פונקציה לספירת כמות המוצרים בכל עמודה (חנות)
function countProducts(x) {
    for (let i = 0; i < shoppingCart.products.length; i++) {// לולאת  שורות במטריצה
        for (let j = 0; j < Matrix[i].length; j++) { // לולאת  עמודות במטריצה
            if (productMinList[x].includes(`${i},${j}`)) { // בדיקה האם המיקום במערך המצויין במשתנה
                if (columnCounts[j]) { // אם העמודה כבר נמדדה, הוספת המוצרים לסכום הקיים
                    columnCounts[j] += Matrix[i][j];
                    sumProduct[j] += 1;//כמה מוצרים בכל חנות
                } else { // אם העמודה טרם נמדדה, יצירת המונה חדש עבור העמודה
                    columnCounts[j] = Matrix[i][j];
                    sumProduct[j] = 0;//כמה מוצרים בכל חנות
                }
            }
        }
    }
}
//פונקציה שמכניסה את האינדקסים של החנויות לפי מספר הקניה 
function IndexStore(x) {
    let i = 0;
    for (let j = 0; j < productMinList[x].length; j++) {
        let found = false;
        for (let k = 0; k < IndexList.length; k++) {
            if (productMinList[x][j].j === IndexList[k]) {
                found = true;
                break;
            }
        }
        if (!found) {
            IndexList[i++] = productMinList[x][j].j;
        }
    }
}
// פונקציה שממינת את מערך האינדקסים מהקטן לגדול
function sortIndexesByQuantity() {
    let indexQuantityPairs = IndexList.map((index, i) => [index, sumProduct[i]]);
    indexQuantityPairs.sort((a, b) => a[1] - b[1]);
    IndexList = indexQuantityPairs.map(pair => pair[0]);
}
// פונקציה שמצמצמת את החנויות
function ReductionOfStores() {
    let i = 0;//בשביל מערך האינדקסים החדשים במטריצה
    let min = 0;//בשביל לדעת את המיקום הבא הזול
    let x = 0;//בשביל לדעת באיזה שורה במטריצה אוחזים
    while (IndexList.length != 1) {
        x++;
        for (let k = 0; k < IndexList.length; k++) {//עובר על כל החנויות ששם הכי זול לבנתיים
            for (let j = 0; j < productMinList[x - 1].length; j++) {//עובר על הקניה הראשונה
                if (productMinList[x - 1][j].j == IndexList[k])//בודק איזה חנות בשביל לדעת איזה מוצר לעבור עכשיו
                    min = IndexList[k];
                for (let index = 1; index < productMinList[x - 1].length; index++) {
                    if (Matrix[productMinList[x - 1][j].i][IndexList[index]] < Matrix[productMinList[x - 1][j].i][min] && Matrix[productMinList[x - 1][j].i][IndexList[index]] != -1)//
                    {
                        productMinList[x][i++] = productMinList[x - 1][j].i, IndexList[index];//מכניס את האינדקס של חנות אחרת שגם זולה מתוך החנויות שבמערך
                        min = IndexList[index];
                    }
                    else if(Matrix[productMinList[x - 1][j].i][IndexList[index]] != -1)
                        productMinList[x][i++] = productMinList[x - 1][j].i, min;
                }
            }
        }
        IndexStore(x)//פונקציה שמכניסה לתוך מערך האינדקסים את המיקומים החדשים
        countProducts(x);//פונקציה שמחשבת כמה מוצרים יש עכשיו בכל עמודה
        sortIndexesByQuantity()//פונקציה שממינת את המערך של החנויות
        i = 0;
    }
}//אותה פונקציה רק ביעילות יותר טובה
function ReductionOfStores() {
    let i = 0;
    let min = 0;
    let x = 0;
    while (IndexList.length != 1) {
        x++;
        for (let k of IndexList) {
            for (let j of productMinList[x - 1]) {
                if (j.j == k) {
                    min = k;
                }
                let minVal = Matrix[j.i][min];
                for (let index = 1; index < IndexList.length; index++) {
                    let val = Matrix[j.i][IndexList[index]];
                    if (val < minVal && val != -1) {
                        productMinList[x][i++] = [j.i, IndexList[index]];
                        min = IndexList[index];
                        minVal = val;
                    } else if(val!=-1){
                        productMinList[x][i++] = [j.i, min];
                    }
                }
            }
        }
        IndexStore(x);
        countProducts(x);
        sortIndexesByQuantity();
        i = 0;
    }
}
// מבחינת מחיר זול פונקציה שבודקת כמה יוצא בכל מסלול במטריצה של האינדקסים
function Sum() {
    for (let i = 0; i < productMinList.length; i++) {
        for (let j = 0; j < productMinList.length; j++) {
            sum[i] += Matrix[productMinList[i][j].i][productMinList[i][j].j];
        }
    }
    for (let k = sum.length - 1; k >= 0; k--) {
        if (sum[k] < sum[0] * 0.5) {
            sumOfFirst = k;
        } else if (sum[k] < sum[0] * 0.10) {
            sumOfsecond = k;
        } else if (sum[k] < sum[0] * 0.15) {
            sumOfLast = k;
        }
    }
}
//מבחינת מרחק קרוב פונקציה שבודקת כמה יוצא בכל מסלול במטריצה של האינדקסים
function shortDistance(coordinates) {
    let distances = [];
    let sumdistance = 0;
    for (let i = 0; i < productMinList.length; i++) {
        for (let j = 0; j < productMinList.length; j++) {
            let store = productMinList[i][j].j;
            let distance = calculateDistance(branch_list[store].coordinates, coordinates);//מחשב את המרחק
            sumdistance += distance;//מוסיף למרחקים הקיימם כבר במסלול זה
        }
        distances[i] = sumdistance;//מכניס את המרחק הכולל של מסלול זה
    }
    let min1 = distances[0];
    let min2 = distances[1];
    let min3 = distances[2];
    for (let k = 1; k < distances.length; k++) {//בדיקה מה  הכי קצר
        if (distances[k] < min1) {
            min1 = distances[k];
            shortDistances[0] = k;
        }
        else
            if (distances[k] < min2) {
                min2 = distances[k];
                shortDistances[1] = k;
            }
            else
                if (distances[k] < min3) {
                    min3 = distances[k];
                    shortDistances[2] = k;
                }
    }
}
//לפי המחיר הזול פונקציה שבודקת איזה חנויות נמצאות ב3 המסלולים
function finalStoreOfPrice() {
    const a = [];
    const length = 0;
    if (sumOfFirst != sumOfsecond && sumOfLast != sumOfsecond) {//בודק שזה לא אותו חנות כי אולי מצא פחות מ3 מסלולים שעונים על התנאי של 5% 10% 15%
        let i = 0;
        length = a.length;
        for (let index = 0; index < productMinList[sumOfFirst].length; index++) {//עבור המסלול הראשון
            for (let k = 0; k < length; k++) {
                if (a[k] == branch_list[productMinList[sumOfFirst][index].j])//בדיקה שעוד לא הכניס את החנות הזו למערך של החנויות הסופיות
                    break;
            }
            if (k == length)
                a[index] = branch_list[productMinList[sumOfFirst][index].j];
        }
        storeFinal[i++] = a;
        a = [];
        for (let index = 0; index < productMinList[sumOfsecond].length; index++) {//עבור המסלול השני
            for (let k = 0; k < length; k++) {
                if (a[k] == branch_list[productMinList[sumOfsecond][index].j])//בדיקה שעוד לא הכניס את החנות הזו למערך של החנויות הסופיות
                    break;
            }
            if (k == length)
                a[index] = branch_list[productMinList[sumOfsecond][index].j];
        }
        storeFinal[i++] = a;
        a = [];
        for (let index = 0; index < productMinList[sumOfLast].length; index++) {//עבור המסלול השלישי
            for (let k = 0; k < length; k++) {
                if (a[k] == branch_list[productMinList[sumOfLast][index].j])//בדיקה שעוד לא הכניס את החנות הזו למערך של החנויות הסופיות
                    break;
            }
            if (k == length)
                a[index] = branch_list[productMinList[sumOfLast][index].j];
        }
        storeFinal[i] = a;
    }
}
//לפי המקום הקרוב פונקציה שבודקת איזה חנויות נמצאות ב3 המסלולים
function finalStoreOfDistance() {
    let a = [];
    let length = 0;
    if (shortDistances[0] != shortDistances[1] && shortDistances[1] != shortDistances[2]) {
        let i = 0;
        length = a.length;
        for (let index = 0; index < productMinList[shortDistances[0]].length; index++) {
            for (let k = 0; k < length; k++) {
                if (a[k] == branch_list[productMinList[shortDistances[0]][index].j])
                    break;
            }
            if (k == length)
                a[index] = branch_list[productMinList[shortDistances[0]][index].j];
        }
        storeFinal[i++] = a;
        a = [];
        for (let index = 0; index < productMinList[shortDistances[1]].length; index++) {
            for (let k = 0; k < length; k++) {
                if (a[k] == branch_list[productMinList[shortDistances[1]][index].j])
                    break;
            }
            if (k == length)
                a[index] = branch_list[productMinList[shortDistances[1]][index].j];
        }
        storeFinal[i++] = a;
        a = [];
        for (let index = 0; index < productMinList[shortDistances[2]].length; index++) {
            for (let k = 0; k < length; k++) {
                if (a[k] == branch_list[productMinList[shortDistances[2]][index].j])
                    break;
            }
            if (k == length)
                a[index] = branch_list[productMinList[shortDistances[2]][index].j];
        }
        storeFinal[i] = a;
    }
}
//פונקציה שבונה את הגרף
function Graph(coordinates) {
    const distanceA = calculateDistance(coordinates, storeFinal[0].coordinates)
    const distanceB = calculateDistance(coordinates, storeFinal[1].coordinates)
    const distanceC = calculateDistance(coordinates, storeFinal[2].coordinates)
    const distanceD = calculateDistance(storeFinal[0].coordinates, storeFinal[1].coordinates)
    const distanceE = calculateDistance(storeFinal[0].coordinates, storeFinal[2].coordinates)
    const distanceF = calculateDistance(storeFinal[1].coordinates, storeFinal[2].coordinates)
    graph = {
        'address': { 'store0': distanceA, 'store1': distanceB, 'store2': distanceC },
        'store0': { 'store1': distanceD, 'store2': distanceE },
        'store1': { 'store0': distanceD, 'store2': distanceF },
        'store2': { 'store0': distanceE, 'store1': distanceF },
    };
}
//פונקצית הסוכן הנוסע מחשבת את המסלולים הקצרים
function shortRoute() {
    final = [];
    const locations = Object.keys(graph); // משתנה locations מכיל את המילים המפתח באובייקט graph
    const numLocations = locations.length; // משתנה numLocations מכיל את מספר המילים המפתח באובייקט graph
    let bestPaths = []; // משתנה bestPaths מכיל מערך של נתיבים מיטביים
    let bestDistance = Infinity; // משתנה bestDistance מכיל את המרחק הכי קטן

    function permute(arr, start, end) { // פונקציה פנימית בשם permute שמקבלת מערך, אינדקס התחלה ואינדקס סיום
        if (start === end) { // אם האינדקס התחלה שווה לאינדקס סיום
            let currentPath = arr.join(' -> '); // משתנה currentPath מכיל את המערך המצומצם שבו כל איבר מופרד ב- '->'
            let currentDistance = calculateDistanceA(arr); // משתנה currentDistance מכיל את המרחק המחושב עבור המערך הנוכחי

            if (currentDistance < bestDistance) { // אם המרחק הנוכחי קטן מהמרחק הכי קטן
                bestDistance = currentDistance; // המרחק הכי קטן מתעדכן להיות המרחק הנוכחי
                bestPaths = [arr.slice()]; // המערך bestPaths מתעדכן להכיל רק את המערך הנוכחי
            } else if (currentDistance === bestDistance) { // אם המרחק הנוכחי שווה למרחק הכי קטן
                bestPaths.push(arr.slice()); // המערך הנוכחי מתווסף למערך bestPaths
            }
        } else {
            for (let i = start; i <= end; i++) { // לולאה שעוברת על איברים מהאינדקס התחלה עד האינדקס סיום
                swap(arr, start, i); // קריאה לפונקציה swap שמחליפה בין שני איברים במערך
                permute(arr, start + 1, end); // קריאה רקורסיבית לפונקציה permute עם אינדקס התחלה מעודכן
                swap(arr, start, i); // קריאה לפונקציה swap שמחליפה בין שני איברים במערך כדי להחזירו למצבו המקורי
            }
        }
    }

    function swap(arr, i, j) { // פונקציה פנימית בשם swap שמחליפה בין שני איברים במערך
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    function calculateDistanceA(path) { // פונקציה פנימית בשם calculateDistanceA שמחשבת את המרחק עבור נתיב מסוים
        let distance = 0;

        for (let i = 0; i < path.length - 1; i++) { // לולאה שעוברת על האיברים בנתיב (מלבד האיבר האחרון)
            distance += graph[path[i]][path[i + 1]]; // המרחק מתעדכן בהוספה של המרחק בין האיבר הנוכחי לבין האיבר הבא בנתיב
        }

        distance += graph[path[numLocations - 1]][path[0]]; // המרחק מתעדכן בהוספה של המרחק בין האיבר האחרון לבין האיבר הראשון בנתיב

        return distance; // החזרת המרחק המחושב
    }

    permute(locations, 1, numLocations - 1); // קריאה לפונקציה permute עם האינדקסים הרלוונטיים
    for (let i = 0; i < bestPaths.length; i++) {
        bestPaths.forEach(path => {
            final[i].push(coordinates)
            if (path == 'store0')
                final[i].push(storeFinal[0].coordinates)
            if (path == 'store1')
                final[i].push(storeFinal[1].coordinates)
            if (path == 'store2')
                final[i].push(storeFinal[2].coordinates)
            final[i].push(coordinates)
        });
    }
    return final; // החזרת הנתיבים הקצרים ביותר
    // console.log(`Best paths:`);
    // bestPaths.forEach(path => {
    //   console.log(`  ${path.join(' -> ')}, distance: ${bestDistance}`);
    // });

}
//לבדוק מה לעשות בחנות שאין את המוצר
//לבדוק אם הסיבוכיות זה כמו שרשמתי בספר פרויקט
//לבדוא אם אני צריכה את זה const columnCounts = []; //  מחיר שלהם יצירת אובייקט ריק לצורך ספירת המוצרים בכל עמודה
//להחליף את הconst בlet
module.exports = {
    addShoppingCart
};