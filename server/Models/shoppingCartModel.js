const mongoose = require('mongoose');

const ShoppingCartSchema = mongoose.Schema(
    {
        location: { type: String, required: true },
        distance: { type: String, required: true },
        products: [
            {
                name: { type: String, required: true },
                quantity: { type: Number, required: true },
            },
        ],
    },
    { versionKey: false }
);

const ShoppingCart = mongoose.model('shoppingCart', ShoppingCartSchema, 'ShoppingCart');
module.exports = ShoppingCart;