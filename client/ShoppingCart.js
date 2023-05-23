import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Button } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { basicUrl } from './config';
const {getData, addItem} = require('./service');

const Stack = createStackNavigator();

const ShoppingCartScreen = ({ route, navigation }) => {

  const [products, setProducts] = useState(route.params.products);
  const [quantities, setQuantities] = useState(route.params.quantities);

  const handleSignup = async () => {
  
    const shoppingCartdata = {
      //לסדר פה את המיקום והטווח
     location: route.params.location, 
     distance: route.params.distance, 
      products: products.map((product, index) => ({
        name: product,
        quantity: quantities[index],
      })),
    };
    console.log("userdata", shoppingCartdata)
    // כאן יכול להיות קוד לשליחת המידע לשרת ועיבודו
    // getData(url);
  addItem(basicUrl+'branches/', shoppingCartdata)
  .then(data => console.log("data", data.data))
  .catch(err => console.log("err", err))
  };

  const handleRemoveProduct = (index) => {
    const newProducts = [...products];
    const newQuantities = [...quantities];
    newProducts.splice(index, 1);
    newQuantities.splice(index, 1);
    setProducts(newProducts);
    setQuantities(newQuantities);
  };

  return (
    <View>
      <Text>City: {route.params.location}</Text>
      <Text>Shopping Cart:</Text>
      {products.map((product, index) => (
        <View key={index} style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text>{product}</Text>
          <Text style={{ marginLeft: 10 }}>{quantities[index]}</Text>
          <TouchableOpacity onPress={() => handleRemoveProduct(index)}>
            <Text style={{ color: 'red', marginLeft: 10 }}>Remove</Text>
          </TouchableOpacity>
        </View>
      ))}
      <Button
        title="Check"
        onPress={() => navigation.navigate('TableScreen')}
      />  
          <Button title="Sign Up" onPress={handleSignup} />

    </View>
  );
};

export default ShoppingCartScreen;
