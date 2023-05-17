const Network = require('../models/NetworkModel');
// const getAllNetwork = async () => {
//   try {
//     const network = await Network.find();
//     return network
//   }
//   catch(err) {
//     return err
//   }
// };
// function findObjectByKeyword(data, keyword) {
//   console.log(data);
//   for (let i = 0; i < data.length; i++) {
//     for (let key in data[i]) {
//       if (data[i][key].toString().NameNetwork().includes(keyword.NameNetwork())) {
//         return data[i];
//       }
//     }
//   }
//   return null;
// }
// const find =()=>{
// const obj = findObjectByKeyword(getAllNetwork(), 'אלפיים');
// return obj;
// }
const request = require('request');
const cheerio = require('cheerio');
//פונקציה שמקבלת קישור ותאריך ובודקת אם התאריך עבר כבר
async function checkDateAndReturnLink(link, currentDate) {
  return new Promise((resolve, reject) => {
    // Make a request to the link
    request(link, async function(error, response, html) {
      if (!error && response.statusCode == 200) {
        // Load the HTML into Cheerio
        const $ = cheerio.load(html);
        // Find the table element
        const table = $('table tbody');
        // Find the rows in the table
        const rows = table.find('tr');
        console.log(rows.length)
        // Iterate over the rows
        for (let i = 1; i < rows.length; i++) {
          const row = rows.eq(i);
          const cells = row.find('td');
          // Extract the data from the cells
          const store = cells.eq(0).text().trim();
          const fileType = cells.eq(1).text().trim();
          const date = cells.eq(4).text().trim();
          const category = cells.eq(3).text().trim();
          const branch = cells.eq(2).text().trim();
          const downloadLink = cells.eq(5).find('button').attr('onclick');
          if (downloadLink) {
            // Extract the URL from the onclick attribute
            const startIndex = downloadLink.indexOf("'");
            const endIndex = downloadLink.lastIndexOf("'");
            const url = downloadLink.substring(startIndex + 1, endIndex);
            
            // Now you have the download URL
            console.log(url);
          } else {
            console.log("Download link not found");
          }

          // Check if the date is different from the current date
          if (date !== currentDate) {
            resolve(downloadLink);
            return;
          }
        }

        // If no link was found, resolve with null
        resolve(null);
      } else {
        reject(error);
      }
    });
  });
}
// Example usage
const link = 'https://www.kingstore.co.il/Food_Law/Main.aspx';
const currentDate = '14/05/2023 14:35';
checkDateAndReturnLink(link, currentDate)
  .then((link) => {
    if (link) {
      console.log(`Link found: ${link}`);
    } else {
      console.log('No link found');
    }
  })
  .catch((error) => {
    console.error(error);
  });
  
//
//פונקציה שמחזירה לי את הקישור לרשת מסוימת
async function getLinkByNetwork(networkName) {
  try {
    const network = await Network.findOne({ NameNetwork: networkName });
    if (!network) {
      throw new Error(`Network ${networkName} not found`);
    }
    return network.linkSite;
  } catch (err) {
    console.error(err);
  }
}
async function example() {
  const link = await getLinkByNetwork("אלמשהדאוי קינג סטור בע'מ");
  console.log(link);
}
example();
//
//פונקציה שמחזירה את כל הרשתות שקימות במאגר
const getAllNetwork = async () => {
  try {
    const network = await Network.find();
    return network;
  } catch (err) {
    return err;
  }
};

//
function findObjectByKeyword(data, keyword) {
  for (let i = 0; i < data.length; i++) {
    if (data[i].NameNetwork.includes(keyword)) {
      return data[i];
    }
  }
  return null;
}
//פונקציה שמחזירה לי את השורה שבא מופיע שם החנות
const find = async () => {
  const data = await getAllNetwork();
  const obj = findObjectByKeyword(data, 'מחסני השוק');
  return obj;
};
//

module.exports = {
  getAllNetwork,
  find
};