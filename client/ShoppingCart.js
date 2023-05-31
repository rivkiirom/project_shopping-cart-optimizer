// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, Button } from 'react-native';
// import { createStackNavigator } from '@react-navigation/stack';
// import { basicUrl } from './config';
// const {getData, addItem} = require('./service');

// const Stack = createStackNavigator();

// const ShoppingCartScreen = ({ route, navigation }) => {

//   const [products, setProducts] = useState(route.params.products);
//   const [quantities, setQuantities] = useState(route.params.quantities);

//   const handleSignup = async () => {
  
//     const shoppingCartdata = {
//       //לסדר פה את המיקום והטווח
//      location: route.params.location, 
//      distance: route.params.distance, 
//       products: products.map((product, index) => ({
//         name: product,
//         quantity: quantities[index],
//       })),
//     };
//     console.log("userdata", shoppingCartdata)
//     // כאן יכול להיות קוד לשליחת המידע לשרת ועיבודו
//     // getData(url);
//   addItem(basicUrl+'branches/', shoppingCartdata)
//   .then(data => console.log("data", data.data))
//   .catch(err => console.log("err", err))
//   };

//   const handleRemoveProduct = (index) => {
//     const newProducts = [...products];
//     const newQuantities = [...quantities];
//     newProducts.splice(index, 1);
//     newQuantities.splice(index, 1);
//     setProducts(newProducts);
//     setQuantities(newQuantities);
//   };

//   return (
//     <View>
//       <Text>City: {route.params.location}</Text>
//       <Text>Shopping Cart:</Text>
//       {products.map((product, index) => (
//         <View key={index} style={{ flexDirection: 'row', alignItems: 'center' ,color: 'red'}}>
//           <Text>{product}</Text>
//           <Text style={{ marginLeft: 10 }}>{quantities[index]}</Text>
//           <TouchableOpacity onPress={() => handleRemoveProduct(index)}>
//             <Text style={{ color: 'red', marginLeft: 10 }}>Remove</Text>
//           </TouchableOpacity>
//         </View>
//       ))}
//       <Button
//         title="Check"
//         onPress={() => navigation.navigate('TableScreen')}
//       />  
//           <Button title="Sign Up" onPress={handleSignup} />

//     </View>
//   );
// };

// export default ShoppingCartScreen;


import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Button, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { basicUrl } from './config';
const { getData, addItem } = require('./service');

const Stack = createStackNavigator();

const ShoppingCartScreen = ({ route, navigation }) => {

  const [products, setProducts] = useState(route.params.products);
  const [quantities, setQuantities] = useState(route.params.quantities);
  const [priority, setPriority] = useState(1);

  const handleSignup = async () => {

    const shoppingCartdata = {
      location: route.params.location,
      distance: route.params.distance,
      products: products.map((product, index) => ({
        name: product,
        quantity: quantities[index],
      })),
      priority: priority,
    };
    console.log("userdata", shoppingCartdata)
    // Here can be code to send the information to the server and process it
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

  const handlePriorityCheap = () => {
    setPriority(1);
  };

  const handlePriorityShort = () => {
    setPriority(2);
  };

  const burgundy = 'rgb(200, 0, 30)';
  return (
    <View style={styles.container}>
      <Text style={styles.title}>City: {route.params.location}</Text>
      <Text style={styles.title}>Shopping Cart:</Text>
      {products.map((product, index) => (
        <View key={index} style={styles.item}>
          <Text>{product}</Text>
          <Text style={styles.quantity}>{quantities[index]}</Text>
          <TouchableOpacity onPress={() => handleRemoveProduct(index)}>
            <Text style={styles.remove}>Remove</Text>
          </TouchableOpacity>
        </View>
      ))}
      <View style={styles.preferenceContainer}>
        <Text style={styles.preferenceText}>Select your preference:</Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.preferenceButton, priority === 1 ? styles.preferenceButtonSelected : null]} onPress={handlePriorityCheap}>
            <Text style={[styles.preferenceButtonText, priority === 1 ? styles.preferenceButtonTextSelected : null]}>Cheap</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.preferenceButton, priority === 2 ? styles.preferenceButtonSelected : null]} onPress={handlePriorityShort}>
            <Text style={[styles.preferenceButtonText, priority === 2 ? styles.preferenceButtonTextSelected : null]}>Short Distance</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Sending" onPress={handleSignup}  color={burgundy} />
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
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  quantity: {
    marginLeft: 10,
  },
  remove: {
    color: 'red',
    marginLeft: 10,
  },
  preferenceContainer: {
    alignItems: 'center',
    marginTop: 20,
    width: '80%',
  },
  preferenceText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    width: '100%',
    justifyContent: 'center',
  },
  preferenceButton: {
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgb(200, 0, 30)',
    marginRight: 10,
  },
  preferenceButtonText: {
    color: 'rgb(200, 0, 30)',
    fontWeight: 'bold',
  },
  preferenceButtonSelected: {
    backgroundColor: 'rgb(200, 0, 30)',
  },
  preferenceButtonTextSelected: {
    color: 'white',
  },
});

export default ShoppingCartScreen;
