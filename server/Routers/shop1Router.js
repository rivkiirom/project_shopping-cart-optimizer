const express = require('express');
const shopControllers = require('../Controllers/shop1Controller');
const router = express.Router();
// shopControllers.getShop1('http://prices.shufersal.co.il/')
// shopControllers.getShop1('http://matrixcatalog.co.il/NBCompetitionRegulations.aspx');
//עובד
//נתיב החסד
shopControllers.getShop1('http://141.226.222.202/');
module.exports = router; 