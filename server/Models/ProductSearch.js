const mongoose = require('mongoose');

const ProductSearchSchema = mongoose.Schema(
    {
        Name: {type: String, required: true},
        Price: {type: String, required: true}
    },
    {versionKey : false} 
);

const ProductSearch = mongoose.model('ProductSearch', ProductSearchSchema, 'ProductSearch');

module.exports = ProductSearch;