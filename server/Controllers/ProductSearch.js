const ProductSearch = require('../Models/ProductSearch');
const fs = require('fs');
const xml2js = require('xml2js');
//פונקציה שמוציאה רק את המחירים ןהשמות של שמוצרים ומכינסה לדטה
// קריאה לקובץ XML
const xml = fs.readFileSync('./Downloads/PriceFull7290027600007-001-202305100300.xml', 'utf-8');
const  findItemNames=()=>{
// המרת ה-XML למבנה נתונים מסוג JSON
xml2js.parseString(xml, (err, result) => {
  if (err) {
    console.error(err);
    return;
  }

  const items = result.root.Items[0].Item;

  // עברית לא תמיד מתאימה למשתנים, לכן מומלץ להשתמש בערכים אחרים עבור המשתנים
  const filteredItems = items.filter((item) => {
    return item.ItemStatus[0] === '1';
  }).map((item) => {
      
    return {
      Name: item.ItemName[0],
      Price: item.ItemPrice[0]
    };
  });
  ProductSearch.create(filteredItems)
  // console.log(filteredItems);
});
}
module.exports = {
    findItemNames
  };