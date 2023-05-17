const express = require('express');
const networkKControllers = require('../Controllers/NetworkController');
const router = express.Router();
 router.route('/').get(async(req, res) => {
    const result = await networkKControllers.find();
    res.json(result);
 });
 
router.route('/').get(async(req, res) => {
    const result = await networkKControllers.getAllNetwork();
    res.json(result);
 });

module.exports = router; 