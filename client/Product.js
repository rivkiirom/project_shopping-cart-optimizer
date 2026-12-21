import React, { useState, useRef } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

const ProductScreen = ({ route, navigation }) => {
  const [products, setProducts] = useState([]);
  const productInputRef = useRef(null);
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [quantities, setQuantities] = useState([]);
  const burgundy = 'rgb(200, 0, 30)';
  const addProduct = () => {
    setProducts([...products, product]);
    setQuantities([...quantities, quantity]);
    setProduct('');
    setQuantity('');
    productInputRef.current.clear();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter Product:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Product"
        onChangeText={(text) => setProduct(text)}
        ref={productInputRef}
        value={product}
      />

      <Text style={styles.title}>Enter Quantity:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Quantity"
        onChangeText={(text) => setQuantity(text)}
        ref={productInputRef}
        value={quantity}
      />

      <Button title="Add Product" onPress={addProduct} color={burgundy} />

      <View style={{ marginTop: 10 }}>
        <Button
          title="Go to Shopping Cart"
          onPress={() =>
            navigation.navigate('ShoppingCartScreen', {
              location: route.params.location,
              distance: route.params.distance,
              products: products,
              quantities: quantities,
            })
          }
          color={burgundy}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
    width: '80%',
  },
});

export default ProductScreen;
