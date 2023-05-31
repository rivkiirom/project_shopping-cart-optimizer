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
const xml2js = require('xml2js');
const aa = () => {
  // The path of grace
  const fileUrl = 'http://141.226.222.202/prices/Price7290058160839-004-202305171003.gz';

  request.get(fileUrl, (err, res, body) => {
    if (err) {
      console.error(err);
      return;
    }

    // Set the file path and name
    const filePath = './Downloads/Price7290058160839-004-202305171003.gz';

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
const Branches = require('../models/BranchesModel');

const bb = () => {
  
  // הכנסת הנתונים למסד הנתונים
  const data = {
    name: 'My Network',
    branches: [
      {
        address: 'Address 1',
        coordinates: {
          lat: 123,
          lng: 456
        },
        products: [
          {
            price: 10,
            name: 'Product 1'
          },
          {
            price: 20,
            name: 'Product 2'
          }
        ]
      },
      // נוסיף סניף נוסף כאן
    ]
  };

  Branches.create(data)
    .then(() => {
      console.log('Data inserted successfully');
    })
    .catch((error) => {
      console.error('Error inserting data:', error);
    });
}
const cc = () => {
  // The path of grace
  const fileUrl = 'http://141.226.222.202/prices/Price7290058160839-004-202305171003.gz';

  request.get(fileUrl, (err, res, body) => {
    if (err) {
      console.error(err);
      return;
    }

    // Set the file path and name
    const filePath = './Downloads/Price7290058160839-004-202305171003.gz';

    // Extract the gz file
    zlib.gunzip(body, (err, result) => {
      if (err) {
        console.error(err);
        return;
      }

      // Parse the XML file
      const parser = new xml2js.Parser();
      parser.parseString(result, (err, result) => {
        if (err) {
          console.error(err);
          return;
        }

        const branches = result.prices.branches[0].branch;
        const products = branches[0].product;

        // Connect to the MongoDB database

        // Loop through each branch in the XML file
        branches.forEach((branch) => {
          const branchName = branch.name[0];
          const branchAddress = branch.address[0];
          const branchCoordinates = {
            lat: branch.latitude[0],
            lng: branch.longitude[0],
          };

          // Loop through each product in the branch
          branch.product.forEach((product) => {
            const productName = product.name[0];
            const productPrice = product.price[0];

            // Find the branch in the MongoDB collection
            Branches.findOne({ 'branches.name': branchName }, (err, doc) => {
              if (err) {
                console.error(err);
                return;
              }

              // Add the product to the branch's products array
              doc.branches.forEach((branch) => {
                if (branch.name === branchName) {
                  branch.products.push({
                    name: productName,
                    price: productPrice,
                  });
                }
              });

              // Save the updated branch to the MongoDB collection
              doc.save((err) => {
                if (err) {
                  console.error(err);
                  return;
                }
                console.log(`Product ${productName} added to branch ${branchName}`);
              });
            });
          });
        });
      });
    });
  });
};

module.exports = {
  getShop1,
  aa
};