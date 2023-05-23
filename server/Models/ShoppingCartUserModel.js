const mongoose = require('mongoose');

const ShoppingCartuserSchema = mongoose.Schema(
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

const ShoppingCartuser = mongoose.model('shoppingCartuser', ShoppingCartuserSchema, 'ShoppingCartuser');
module.exports = ShoppingCartuser;