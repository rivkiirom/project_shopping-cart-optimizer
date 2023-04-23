import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

const ShoppingCartScreen = ({ route }) => {
  const { city, products } = route.params;

  return (
    <View>
      <Text>City: {city}</Text>
      <Text>Shopping Cart:</Text>
      {products.map((product, index) => (
        <Text key={index}>{product}</Text>
      ))}
    </View>
  );
};
export default ShoppingCartScreen;