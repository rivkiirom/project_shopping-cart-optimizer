const axios = require('axios');
//{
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
// Define matrix dimensions
const rows = 3;
const cols = 4;

async function myFunction() {
  const location = '37.7749,-122.4194'; // San Francisco, CA
  const range = 5000; // 5 kilometers

  const stores = await getStoresInRange(location, range);
  console.log(stores);
}
myFunction();
//}
const insertData=(listOfUserProduct,location,range)=>{
// לשלוח פה  את המיקום ואת הטווח לפונקציה שמחזירה את כל החנויות שבטווח הזה לתוך המשתנה stores

//ליצור מטריצה (או לשאול את דרבקין על מבנה נתונים יעיל אחר)
//למלא אותו בנתונים-אם זה מטריצה- כל שורה מייצגת מוצר מהרשימת קניות וכל עמודה חנות אחרת שנמצאת בטווח
//כל שדה במטריצה מורכב ממחיר ומדגל האם הוא המחיר הזול ביותר מבין החנויות
//לסכום את כל סכום הקניה הראשונית
//לסכום לכל עמודה (חנות ) כמה מוצרים יש בה וגם כמה יוצא בכל חנות הקניה של המוצרים
//להתחיל מהחנות שיש בה הכי קצת מוצרים  ולנסות להעביר  לחנות אחרת עם ההפרש הכי קטן
//ככה עד שסכום הקניה מתייק ב5% מהסכום הראשוני
//לשלוח את רשימת החנויות למסלול הקצר ביותר
//להציג למשתמש מפה/ או את סדר החנויות ואיזה מוצרים באיזה חנות

}
// Initialize matrix with random values
const matrix = [];
for (let i = 0; i < rows; i++) {
  matrix[i] = [];
  for (let j = 0; j < cols; j++) {
    matrix[i][j] = Math.floor(Math.random() * 10) + 1;
  }
}

// Print matrix
console.log(matrix);