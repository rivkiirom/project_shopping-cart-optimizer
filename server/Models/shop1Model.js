const mongoose = require('mongoose');

const shop1Schema = mongoose.Schema(
    {
        f:{type: String, required: true},
        branch:{type: String, required: true},
        network:{type: String, required: true},
        type:{type: String, required: true},
        extension: {type: String, required: true},
        date: {type: String, required: true},
        downloadLink:{type: String, required: true}
    },
    {versionKey : false} 
);

const Shop13 = mongoose.model('shop13', shop1Schema, 'Shop13');
module.exports = Shop13;