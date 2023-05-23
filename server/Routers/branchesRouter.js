const express = require('express');
const branches = require('../Controllers/branchesController');
const router = express.Router();
router.route('/').post(async(req, res) => {
    const obj = req.body;
  branches.addShoppingCart(obj);
  return ''
});
module.exports = router; 