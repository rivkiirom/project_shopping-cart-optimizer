const request = require('request');
const cheerio = require('cheerio');

// Send an HTTP request to the URL
const scraper = ()=> {
  const url = './Downloads/file5.html';
   request(url, function(error, response, html) {
    if (!error && response.statusCode == 200) {
      // Parse the HTML content of the page
      const $ = cheerio.load(html);
  
      // Find the HTML table tag that contains the data
      const table = $('table.table');
  
      // Extract the data from the table rows
      const data = [];
      $('tr', table).each(function(rowIdx, row) {
        const cols = [];
        $('td', row).each(function(colIdx, col) {
          cols.push($(col).text().trim());
        });
         data.push(cols);
      });
  
      // Print the data
      console.log("data", data);
    }
  });

}
scraper()
module.exports = {scraper};