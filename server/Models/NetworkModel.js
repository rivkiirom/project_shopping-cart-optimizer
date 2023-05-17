const mongoose = require('mongoose');

const networkSchema = mongoose.Schema(
    {
        NameNetwork: {type: String, required: true},
        linkSite: {type: String, required: true},
        additionalInformation: {type: String, required: true}
    },
    {versionKey : false} 
);

// userSchema.set('strictQuery', false);

const Network = mongoose.model('network', networkSchema, 'Network');

module.exports = Network;
