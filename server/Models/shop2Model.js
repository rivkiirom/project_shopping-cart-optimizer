const mongoose = require('mongoose');

const shop2Schema = mongoose.Schema(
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

const Shop2 = mongoose.model('shop2', shop2Schema, 'Shop2');
module.exports = Shop2;