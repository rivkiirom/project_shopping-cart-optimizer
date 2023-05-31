const mongoose = require('mongoose');

const latLngSchema = new mongoose.Schema({
  lat: Number,
  lng: Number
});

const productSchema = new mongoose.Schema({
  price: Number,
  name: String
});

const branchSchema = new mongoose.Schema({
  address: String,
  coordinates: latLngSchema,
  products: [productSchema]
});

const networkSchema = new mongoose.Schema({
  name: String,
  branches: [branchSchema]
},
{versionKey : false}
 );

const Branches = mongoose.model('branches', networkSchema,'Branches');
module.exports = Branches;