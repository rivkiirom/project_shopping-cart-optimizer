// const cron = require('node-cron');
// const { Try } = require('./path/to/your/module');
const shop = require('../Models/shopModel');
const cheerio = require('cheerio');
const request = require('request');
const axios = require('axios');
const fs = require('fs');
// //פונקציה שמחזירה לי את המחירים של חנות מסיומת
// const Try = () => {
//   const url = 'http://prices.super-pharm.co.il/';
//   request(url, (error, response, html) => { 
//     if (!error && response.statusCode == 200) { 
//       const $ = cheerio.load(html);
//       const tableRows = $('table tbody tr');
//       const data = [];
      
//       tableRows.each((i, row) => {
//         const columns = $(row).find('td');
//         const store = $(columns[0]).text();  
//         const fileType = $(columns[1]).text();
//         const date = $(columns[2]).text();  
//         const category = $(columns[3]).text();
//         const branch = $(columns[4]).text();
//         const downloadLink = $(columns[5]).find('a').attr('href');

//         data.push({
//           store,
//           fileType,
//           date,
//           category,
//           branch,
//           downloadLink
//          });

//         // Save the scraped data to the shop
//         shop.create({
//           store,
//           fileType,
//           date,
//           category,
//           branch,
//           downloadLink
//         })
//         .then(result => {
//           console.log('Data saved to shop:', result);
//         })
//         .catch(err => {
//           console.error(err);
//         });
//       });
//       console.log(data);
//     }
//   });
// };
//פונקציה להורדה 
// function downloadFile(filename) {
//   const url = `http://prices.super-pharm.co.il/home/getlink/cebffdfbb417333526b14204c245a011/`;
//   console.log(url);
//   axios({
//     url,
//     method: 'GET',
//     responseType: 'stream'
//   })
//   .then(response => {
//     const writer = fs.createWriteStream(`${filename}`);
//     response.data.pipe(writer);
//     writer.on('finish', () => {
//       console.log(`File ${filename} downloaded successfully`);
//     });
//   })
//   .catch(error => {
//     console.error(`Failed to download file ${filename}: ${error}`);
//   });
// }
//  downloadFile('Promo7290661400001-056-202305101537-001.xml.gz')


// const url = 'https://www.kingstore.co.il/Food_Law/Main.aspx';

// request(url, (error, response, html) => {
//   if (!error && response.statusCode === 200) {
//     const $ = cheerio.load(html);
//     const downloadLink = $('button[onclick^="Download"]');
//     console.log('AAAAAAAAAAAAAAAAAAAAAAA downloadLink:', downloadLink);
//     if (downloadLink.length > 0) {
//       const fileUrl = 'https://www.kingstore.co.il/Food_Law/' + downloadLink.attr('onclick').match(/Download\('(.+)'\)/)[1];
//       console.log(' BBBBBBBBBBBBBBBBBBB fileUrl:', fileUrl);

//       http.get(fileUrl, (res) => {
//         const fileName = res.headers['content-disposition'].match(/filename="(.+)"/)[1];
//         const fileStream = fs.createWriteStream(fileName);

//         res.pipe(fileStream);

//         fileStream.on('finish', () => {
//           console.log(`CCCCCCCCCCCCCCCCC File ${fileName} downloaded successfully.`);
//         });
//       }).on('error', (err) => {
//         console.error(`Error downloading file: ${err.message}`);
//       });
//     } else {
//       console.error('Could not find download link on page.');
//     }
//   } else {
//     console.error(`Error loading page: ${error}`);
//   }
// });
// const url = 'https://www.kingstore.co.il/Food_Law/Main.aspx';

// request(url, (error, response, html) => {
//   if (!error && response.statusCode === 200) {
//     const $ = cheerio.load(html);
//     const fileUrl = 'https://www.kingstore.co.il/Food_Law/' + $('a[onclick^="Download"]').attr('onclick').match(/Download\('(.+)'\)/)[1];

//     http.get(fileUrl, (res) => {
//       const fileName = res.headers['content-disposition'].match(/filename="(.+)"/)[1];
//       const fileStream = fs.createWriteStream(fileName);

//       res.pipe(fileStream);

//       fileStream.on('finish', () => {
//         console.log(`File ${fileName} downloaded successfully.`);
//       });
//     }).on('error', (err) => {
//       console.error(`Error downloading file: ${err.message}`);
//     });
//   } else {
//     console.error(`Error loading page: ${error}`);
//   }
// });
////////


// async function downloadFile(filename) {
//   const url = 'http://prices.super-pharm.co.il/home/getlink/cebffdfbb417333526b14204c245a011/';

//   try {
//     const response = await axios({
//       url,
//       method: 'GET',
//       responseType: 'stream'
//     });

//     const writer = fs.createWriteStream(`./Downloads/'${filename}`);
//     response.data.pipe(writer);

//     return new Promise((resolve, reject) => {
//       writer.on('finish', resolve);
//       writer.on('error', reject);
//     });
//   } catch (error) {
//     throw new Error(`Failed to download file ${filename}: ${error.message}`);
//   }
// }

// // Usage
// downloadFile('Promo7290172900007-044-202305161300.gz')
//   .then(() => {
//     console.log('File downloaded successfully');
//   })
//   .catch(error => {
//     console.error(error.message);
//   });
//פונקציה שמורידה ומצרפת את תחילת קישור הדף
// function downloadFile(filename) {
//   const url = `https://maayan2000.binaprojects.com/Main.aspx/${filename}`;
//   axios({
//     url,
//     method: 'GET',
//     responseType: 'arraybuffer'
//   })
//   .then(response => {
//     zlib.gunzip(response.data, (error, result) => {
//       if (error) {
//         console.error(`Failed to decompress file ${filename}: ${error}`);
//         return;
//       }
//       fs.writeFile(filename, result.toString(), error => {
//         if (error) {
//           console.error(`Failed to write file ${filename}: ${error}`);
//           return;
//         }
//         console.log(`File ${filename} downloaded and  decompressed successfully`);
//       });
//     });
//   })
//   .catch(error => {
//     console.error(`Failed to download file ${filename}: ${error}`);
//   });
// }

// downloadFile('Promo7290058159628-060-202305101436.gz');

// Try2()





//לא נותן מכייון שההורדה זה קישור ולא יכול להיות ריק
// const Try = () => {
//   const url = 'http://141.226.222.202/';

//   request(url, (error, response, html) => { 
//     if (!error && response.statusCode == 200) { 
//       const $ = cheerio.load(html);
//       const tableRows = $('table tbody tr');
//       const data = [];
      
//       tableRows.each((i, row) => {
//         const columns = $(row).find('td');
//         const store = $(columns[0]).text();  
//         const fileType = $(columns[1]).text();
//         const date = $(columns[2]).text();
//         const category = $(columns[3]).text();
//         const branch = $(columns[4]).text();
//         // const downloadLink = $(columns[7]).find('a').attr('href');

//         data.push({
//           store,
//           fileType,
//           date,
//           category,
//           branch,
//           // downloadLink
//          });

//         // Save the scraped data to the shop
//         shop.create({
//           store,
//           fileType,
//           date,
//           category,
//           branch,
//           // downloadLink
//         })
//         .then(result => {
//           console.log('Data saved to shop:', result);
//         })
//         .catch(err => {
//           console.error(err);
//         });
//       });
//       console.log(data);
//     }
//   });
// };






















// const puppeteer = require('puppeteer');

// async function scrapeAndDownload(url) {
//   const browser = await puppeteer.launch({ headless: "new" });
//   const page = await browser.newPage();
//   await page.goto(url);

//   // Find the link to the file
//   const link = await page.evaluate(() => {
//     const linkElement = document.querySelector('a.price_item_link');
//     return linkElement  ? linkElement.href : null;
//   });

//   // Download the file
//   if (link) {
//     const filename = link.split('/').pop();
//     const file = fs.createWriteStream(filename);
//     https.get(link, (response) => {
//       response.pipe(file);
//       console.log(`File downloaded to ${filename}`);
//     });
//   } else {
//     console.log('File not found');
//   }

//   await browser.close();
// }

// scrapeAndDownload('https://prices.super-pharm.co.il/');

// const http = require('http');
// const https = require('https');
// const fs = require('fs');
// const path = require('path');
// const puppeteer = require('puppeteer');

// async function downloadFile(url) {
//   const protocol = url.startsWith('https') ? https : http;

// protocol.get(url, async (response) => {
//     const filename = path.basename(url);
//     const fileStream = fs.createWriteStream(filename);

//     response.pipe(fileStream);

//     fileStream.on('finish', () => {
//       console.log(`File downloaded to ${filename}`);
//       const fileContent = fs.readFileSync(filename, 'utf8');
//       console.log(fileContent);
//     });

//     // Write the response HTML to a file
//     const htmlStream = fs.createWriteStream('response.html');
//     response.pipe(htmlStream);

//     // Use Puppeteer to click on the link that triggers the download
//     const browser = await puppeteer.launch();
//     const page = await browser.newPage();
//     await page.goto(url);
//     await page.click('a.price_item_link');
//     await page.waitForTimeout(5000);
//     await browser.close();
//   });
// }



// const puppeteer = require('puppeteer');
// const fs = require('fs');

// async function downloadPage(url) {
//   const browser = await puppeteer.launch();
//   const page = await browser.newPage();

//   // Navigate to the page
//   await page.goto(url);

//   // Click on the link that triggers the download using page.evaluate()
//   await page.evaluate(() => {
//     const downloadLink = document.querySelector('.price_item_link');
//     downloadLink.click();
//   });

//   // Wait for the download to complete
//   const response = await page.waitForResponse((response) => {
//     return response.url().endsWith('.pdf');
//   });

//   // Get the downloaded file's content
//   const buffer = await response. buffer();
//   const filename = response.url().split('/').pop();
//   fs.writeFileSync(filename, buffer);
//   const fileContent = fs.readFileSync(filename, 'utf8');

//   await browser.close();

//   return fileContent;
// }
//  const request = require('request');
//פונקציה שמורידה לי קובץ לא טוב
const aa = ()=>{
  const fileUrl = 'http://prices.super-pharm.co.il/PromoFull7290058108879-338-202305101302.gz';
  
  request.get(fileUrl, (err, res, body) => {
    if (err) {
      console.error(err);
      return;
    }
  
    // Set the file path and name
    const filePath = './Downloads/file3.gz';
  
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
//פונקציה שלוקחת מחירים מהקישור של החנות בראשונה
// const url = 'https://www.kingstore.co.il/Food_Law/Main.aspx';
// const puppeteer = require('puppeteer');
// (async () => {
//   const browser = await puppeteer.launch();
//   const page = await browser.newPage();
//   await page.goto(url);

//   // Wait for the table to load
//   await page.waitForSelector('table');

//   // Get the HTML content of the table
//   const html = await page.evaluate(() => document.querySelector('table').outerHTML);

//   // Load the HTML content using Cheerio
 //   const $ = cheerio.load(html);

//   // Loop through each row in the table and extract the data
//   $('tr').each(async (i, row) => {
//     const filename = $(row).find('td').eq(0).text().trim();
//     const address = $(row).find('td').eq(1).text().trim();
//     const category = $(row).find('td').eq(2).text().trim();
//     const extension = $(row).find('td').eq(3).text().trim();
//     const datetime = $(row).find('td').eq(4).text().trim();
//     const downloadLink = $(row).find('button').attr('onclick');

//     try {
//       const response = await axios.get(downloadLink);
//       const html = response.data;
  
//       // Save the HTML content to a file
//       fs.writeFileSync('webpage.html', html);
      
//       console.log('Webpage downloaded successfully.');
//     } catch (error) {
//       console.error('Error downloading the webpage:', error.message);
//     }


//     // Print the extracted data
//     console.log(filename);
//     console.log(address);
//     console.log(category);
//     console.log(extension);
//     console.log(datetime);
//     console.log(downloadLink);

//     // Navigate to the download URL
//     await page.goto(downloadLink);

//     // Wait for the download to complete
//     await page.waitForTimeout(5000);

//     // Get the HTML content of the page
//     const html = await page.content();

//     // Write the HTML content to a file
//     fs.writeFileSync('./Downloads/page.html', html);
//   });

//   await browser.close();
// })();
// Try()
//פונקציה שיקרה רק  3 פעמים ביום
// Run the Try function every day at 9:00, 14:00, and 19:00
// cron.schedule('0 9,14,19 * * *', () => {
//   Try();
// });
// aa()
// Try();
module.exports = {
  // Try,
};