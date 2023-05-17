const mongoose = require('mongoose');

const shopSchema = mongoose.Schema(
    {
        store:{type: String, required: true},
        fileType:{type: String, required: true},
        date:{type: String, required: true},
        category: {type: String, required: true},
        branch: {type: String, required: true},
        downloadLink:{type: String, required: true}
    },
    {versionKey : false} 
);

const Shop = mongoose.model('shop', shopSchema, 'Shop');

module.exports = Shop;
