const express = require('express');
const shoppingCartControllers = require('../Controllers/shoppingCartController');
const router = express.Router();

router.route('/').get(async(req, res) => {
   const result = await shoppingCartControllers.getAllPoduct();
   res.json(result);
});

router.route('/:id').get(async(req, res) => {
    const result = await shoppingCartControllers.getProductById(req.params.id);
    res.json(result);
});

router.route('/').post(async(req, res) => {
    const obj = req.body;
    const result = await shoppingCartControllers.addShoppingCart(obj);
    console.log(result)
    res.json(result);
});

router.route('/:id').put(async(req, res) => {
    const obj = req.body;
    const result = await shoppingCartControllers.updateshoppingCart(obj, req.params.id);
    res.json(result);
});

router.route('/:id').delete((req, res) => {
    const result = shoppingCartControllers.deleteshoppingCart(req.params.id);
    res.json(result);
})

module.exports = router;