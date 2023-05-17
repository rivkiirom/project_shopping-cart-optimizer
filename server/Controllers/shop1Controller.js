const cheerio = require('cheerio');
const request = require('request');
const shop1 = require('../Models/shop1Model');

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

            console.log(data);

            // Insert data to MongoDB
            shop1.create(data)
                 .then(result => {
                    console.log('Data saved to shop:', result);
                })
                .catch(err => {
                    console.error(err);
                });
        }
    });
};
module.exports = {
getShop1
};