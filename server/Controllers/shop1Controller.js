const cheerio = require('cheerio');
const request = require('request');
const shop1 = require('../Models/shop1Model');
//פונקציה שמקבלת קישור לרשת מסוימת ומכניסה לתוך הדאטה את הטבלה של הנתונים ואת הקישור לדף שממנו יורד המחירים
const getShop1 = (url) => {
    request(url, (error, response, html) => {
        if (!error && response.statusCode == 200) {
            const $ = cheerio.load(html);
            const tableRows = $('table tbody tr');
            const data = [];

            tableRows.each((i, row) => {
                const columns = $(row).find('td');
                const f = $(columns[0]).text();
                const network = $(columns[1]).text();
                const branch = $(columns[2]).text();
                const type = $(columns[3]).text();
                const extension = $(columns[4]).text();
                const date = $(columns[6]).text();
                const downloadLink = $(columns[7]).find('a').attr('href');
                if (type === 'מחירים מלא') {
                    data.push({
                        f,
                        network,
                        branch,
                        type,
                        extension,
                        date,
                        downloadLink
                    });
                }
            });

            // console.log('data',data);

            // Insert data to MongoDB
            shop1.create(data)
                 .then(result => {
                    // console.log('Data saved to shop:', result);
                })
                .catch(err => {
                    console.error(err);
                });
        }
    });
};
//פונקציה להורדת קובץ
// const aa = ()=>{
//     //נתיב החסד	
//       const fileUrl = 'http://141.226.222.202/prices/Price7290058160839-004-202305171003.gz';
      
//       request.get(fileUrl, (err, res, body) => {
//         if (err) {
//           console.error(err);
//           return;
//         }
      
//         // Set the file path and name
//         const filePath = './Downloads/file5.xml';
      
//         // Save the file to disk
//         fs.writeFile(filePath, body, (err) => {
//           if (err) {
//             console.error(err);
//             return;
//           }
//           console.log(`File saved to ${filePath}`);
//         });
//       });
// };
const zlib = require('zlib');
const fs = require('fs');

const aa = () => {
  // The path of grace
  const fileUrl = 'http://141.226.222.202/prices/Price7290058160839-004-202305171003.gz';

  request.get(fileUrl, (err, res, body) => {
    if (err) {
      console.error(err);
      return;
    }

    // Set the file path and name
    const filePath = './Downloads/Price7290058160839-004-202305171003.zg';

    // Extract the gz file
    zlib.gunzip(body, (err, result) => {
      if (err) {
        console.error(err);
        return;
      }

      // Save the extracted file to disk
      fs.writeFile(filePath, result, (err) => {
        if (err) {
          console.error(err);
          return;
        }
        console.log(`File saved to ${filePath}`);
      });
    });
  });
};
  aa()
module.exports = {
getShop1,
aa
};