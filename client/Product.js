import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

const ProductScreen = ({ navigation, route }) => {
  const [products, setProducts] = useState([]);
  const [product,setProduct] = useState("");
  const addProduct = () => {
      console.log(product)
    setProducts([...products, product])
  }

  return (
    <View>
      <Text>Enter Product:</Text>
      <TextInput
        placeholder="Enter Product"
        onChangeText={(text) => setProduct( text)}
      />
      <Button
        title="Add Product"
        //disabled={products.length === 0}
        onPress={addProduct}
      />
      <Button
        title="Go to Shopping Cart"
        //disabled={products.length === 0}
        onPress={() => navigation.navigate('ShoppingCartScreen', { city: route.params.city, products })}
      />
    </View>
  );
};
export default ProductScreen;