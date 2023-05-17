const express = require('express');
const shopControllers = require('../Controllers/shopController');
const router = express.Router();

// router.route('/').post(async(req, res) => {
//     const obj = req.body;
//     const result = await shopControllers.Try(obj);
//     console.log(result)
//     res.json(result);
// });

// router.route('/').get(async(req, res) => {
//     const result = await shopControllers.Try();
//     res.json(result);
//  });

//  router.get('/scrape', (req, res) => {
//     // shopControllers.Try();
//     res.send('Scraping data...');
//   });
  
// router.route('/').get(async(req, res) => {
//     console.log("ppp")
//     shopController.Try((data) => {
//       // Do something with the extracted data, like saving it to a database or rendering it in a view
//        console.log(data);
//       res.send('Shop data processed successfully!');
//     });
//   });

module.exports = router; 