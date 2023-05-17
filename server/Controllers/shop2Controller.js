const cheerio = require('cheerio');
const request = require('request');
const shop2 = require('../Models/shop2Model');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const puppeteer = require('puppeteer');
// function getDataFromTable(siteUrl) {
//   axios.get(siteUrl)
//     .then((response) => {
//       const html = response.data;
//       const $ = cheerio.load(html);
//       const tableData = [];

//       $('table tr').each(function() {
//         const row = {};
//         $('td', this).each(function(i) {
//           if(i==0){
//             row[`column${i}`] = $('a').attr('href');
//           }else {
//           row[`column${i}`] = $(this).text();
//         }
//         });
//         tableData.push(row);
//       });

//       console.log(tableData);
//       // shop2.create(tableData)
//     })
//     .catch((error) => {
//       console.error(`Error getting data from ${siteUrl}: ${error}`);
//     });
// }
// getDataFromTable('http://prices.shufersal.co.il/')


// const Shop2 = require('../Models/shop2Model');

// // חיבור למסד הנתונים

// function getDataFromTable(siteUrl) {
//   axios.get(siteUrl)
//     .then((response) => {
//       const html = response.data;
//       const $ = cheerio.load(html);
//       const tableData = [];

//       $('table tr').each(function() {
//         const row = {};
//         $('td', this).each(function(i) {
//           if(i==0){
//             row[`column${i}`] = $('a').attr('href');
//           }else {
//           row[`column${i}`] = $(this).text();
//         }
//         });
//         tableData.push(row);
//       });

//       console.log(tableData);
//       // shop2.create(tableData)

//       // הכנסת הנתונים למסד הנתונים
//       Shop2.create(tableData)
//         .then(() => console.log('Data added to database'))
//         .catch(error => console.log('Error adding data to database:', error));

//     })
//     .catch((error) => {
//       console.error(`Error getting data from ${siteUrl}: ${error}`);
//     });
// }

// getDataFromTable('http://prices.shufersal.co.il/');
//עובד
// const Try=()=>{
  
//   const fileUrl = 'Promo7290058108879-334-202305111434.gz';
//   const fileName = 'Promo7290058108879-334-202305111434.gz';

// axios({
//   method: 'get',
//   url: fileUrl,
//   responseType: 'stream'
// }).then(response => {
//   const fileStream = fs.createWriteStream(fileName);
//   response.data.pipe(fileStream);
//   fileStream.on('finish', () => {
//     console.log(`File downloaded to ${fileName}`);
//   });
// });
// }
// Try()
// function getDataFromTable(siteUrl) {
//   axios.get(siteUrl)
//     .then((response) => {
//       const html = response.data;
//       const $ = cheerio.load(html);
//       const tableData = [];

//       $('table tr').each(function() {
//         const row = {};
//         $('td', this).each(function(i) {
//           if(i==0){
//             row[`column${i}`] = $('a').attr('href');
//           }else {
//           row[`column${i}`] = $(this).text();
//         }
//         });
//         tableData.push(row);
//       });

//       console.log(tableData);
//       // shop2.create(tableData)

//       // Download file
//       if (tableData.length > 0 && tableData[0].column0) {
//         const url = tableData[0].column0;
//         const filename = path.basename(url);
//         const filePath = path.join(__dirname, filename);
//         request(url)
//           .pipe(fs.createWriteStream(filePath))
//           .on('close', () => {
//             console.log(`File downloaded: ${filename}`);
//           });
//       }
//     })
//     .catch((error) => {
//       console.error(`Error getting data from ${siteUrl}: ${error}`);
//     });
// }
// getDataFromTable('http://prices.shufersal.co.il/');


// async function scrapeProducts(query) {
//   const browser = await puppeteer.launch();
//   const page = await browser.newPage();

//   // Navigate to the search page
//   await page.goto('http://prices.shufersal.co.il/');

//   // Enter the search query and submit the form
//   await page.type('#txtSearch', query);
//   await page.click('#btnSearch');

//   // Wait for the search results to load
//   await page.waitForSelector('.product-item');

//   // Extract the product names and prices from the search results
//   const products = await page.evaluate(() => {
//     const productEls = document.querySelectorAll('.product-item');

//     return Array.from(productEls).map((productEl) => {
//       const nameEl = productEl.querySelector('.product-name');
//       const priceEl = productEl.querySelector('.price');

//       return {
//         name: nameEl.textContent.trim(),
//         price: priceEl.textContent.trim()
//       };
//     });
//   });

//   await browser.close();

//   return products;
// }

// scrapeProducts('milk')
//   .then((products) => console.log(products))
//   .catch((err) => console.error(err));
// async function downloadFileAndLink(filePath) {
//   // Read the file contents
//   const fileContent = await fs.promises.readFile(filePath, 'utf-8');

//   // Load the file contents into Cheerio
//   const $ = cheerio.load(fileContent);

//   // Find the link in the table
//   const link = $('table a').attr('href');

//   // Download the link and save it to the same folder
//   const fileName = path.basename(link);
//   const fileStream = fs.createWriteStream(path.join(path.dirname(filePath), fileName));
//   const response = await axios({
//     url: link,
//     method: 'GET',
//     responseType: 'stream'
//   });
//   response.data.pipe(fileStream);

//   // Return a promise that resolves when the download is complete
//   return new Promise((resolve, reject) => {
//     fileStream.on('finish', resolve);
//     fileStream.on('error', reject);
//   });
// }
// downloadFileAndLink('./Downloads/file4.html')
//   .then(() => console.log('Download complete'))
//   .catch((err) => console.error('Error downloading file:', err));









// async function downloadHTML(url, filename) {
//   try {
//     const response = await axios.get(url);
//     fs.writeFileSync(filename, response.data);
//     console.log(`File ${filename} downloaded successfully`);
//   } catch (error) {
//     console.error(`Failed to download file ${filename}: ${error}`);
//   }
// }
// downloadHTML('http://pricesprodpublic.blob.core.windows.net/pricefull/PriceFull7290027600007-001-202305100300.gz?sv=2014-02-14&sr=b&sig=kM%2F1JNTdYdvWz1cBl0WRZswpeM4nS%2FL6VHE%2BMzy54iA%3D&se=2023-05-10T21%3A22%3A25Z&sp=r/','PriceFull7290027600007-001-202305100300')
const aa = ()=>{
    const fileUrl = 'http://prices.super-pharm.co.il/home/getlink/cebffdfbb417333526b14204c245a011/';
    
    request.get(fileUrl, (err, res, body) => {
      if (err) {
        console.error(err);
        return;
      }
    
      // Set the file path and name
      const filePath = './Downloads/file5.html';
    
      // Save the file to disk
      fs.writeFile(filePath, body, (err) => {
        if (err) {
          console.error(err);
          return;
        }
        console.log(`File saved to ${filePath}`);
      });
    });

    
}
aa()
// const axios = require('axios');
// const fs = require('fs');
// function downloadFile(filename) {
//     const url = `http://pricesprodpublic.blob.core.windows.net/pricefull/PriceFull7290027600007-001-202305100300.gz?sv=2014-02-14&sr=b&sig=kM%2F1JNTdYdvWz1cBl0WRZswpeM4nS%2FL6VHE%2BMzy54iA%3D&se=2023-05-10T21%3A22%3A25Z&sp=r/`;
//     console.log(url);
//     axios({
//       url,
//       method: 'GET',
//       responseType: 'stream'
//     })
//     .then(response => {
//       const writer = fs.createWriteStream(`${filename}`);
//       response.data.pipe(writer);
//       writer.on('finish', () => {
//         console.log(`File ${filename} downloaded successfully`);
//       });
//     })
//     .catch(error => {
//       console.error(`Failed to download file ${filename}: ${error}`);
//     });
//   }

const getShop2 = (url) => {
    request(url, (error, response, html) => {
        if (!error && response.statusCode == 200) {
            const $ = cheerio.load(html);
            const tableRows = $('table tbody tr');
            const data = [];

            tableRows.each((i, row) => {
                const columns = $(row).find('td');
                const f = $(columns[1]).text();
                const network = $(columns[2]).text();
                const branch = $(columns[4]).text();
                const type = $(columns[3]).text();
                const extension = $(columns[5]).text();
                const date = $(columns[6]).text();
                const downloadLink = $(columns[0]).find('a').attr('href');
                // Download the linked file into MongoDB using the shop2 model
                const file = new shop2({ url: downloadLink });
                file.save( )
                  .then(() => {
                      console.log(`File saved to MongoDB: ${downloadLink}`);
                  })
                  .catch((err) => {
                    console.error(err);
                  });
                
                // if (type === 'pricefull') {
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
            );

            // Insert data to MongoDB
            shop2.create(data)
                 .then(result => {
                    console.log('Data saved to shop:', result);
                })
                .catch(err => {
                    console.error(err);
                });
        }
    });
};

// getShop2('./Downloads/file4.zg')
// Define a function to download an HTML file, extract a link, and download the linked file into MongoDB
// const downloadFile = (url) => {
//   // Download the HTML file from the URL
//   request(url, (error, response, html) => {
//     if (!error && response.statusCode === 200) {
//       // Load the HTML file into Cheerio for parsing
//       const $ = cheerio.load(html);
//       // Find the link in the table
//       const link = $('table tr td a').attr('href');
//       // Download the linked file into MongoDB using the shop2 model
//       const file = new shop2({ url: link });
//       file.save( )
//         .then(() => {
//           console.log(`File saved to MongoDB: ${link}`);
//         })
//         .catch((err) => {
//           console.error(err);
//         });
//     }
//   });
// };

// Call the function with a URL
// downloadFile('http://prices.shufersal.co.il/');


// const getShop2 = (url) => {
//     request(url, (error, response, html) => {
//         if (!error && response.statusCode == 200) {
//             const $ = cheerio.load(html);
//             const tableRows = $('table tbody tr');
//             const data = [];

//             tableRows.each((i, row) => {
//                 const columns = $(row).find('td');
//                 const f = $(columns[0]).text();
//                 const network = $(columns[1]).text();
//                 const branch = $(columns[2]).text();
//                 const type = $(columns[3]).text();
//                 const extension = $(columns[4]).text();
//                 const date = $(columns[6]).text();
//                 const downloadLink = $(columns[7]).find('a').attr('href');
//                 if (type === 'מחירים מלא') {
//                     data.push({
//                         f,
//                         network,
//                         branch,
//                         type,
//                         extension,
//                         date,
//                         downloadLink
//                     });
//                 }
//             });

//             console.log(data);

//             // Insert data to MongoDB
//             shop2.create(data)
//                  .then(result => {
//                     console.log('Data saved to shop:', result);
//                 })
//                 .catch(err => {
//                     console.error(err);
//                 });
//         }
//     });
// };

module.exports = {
getShop2
};