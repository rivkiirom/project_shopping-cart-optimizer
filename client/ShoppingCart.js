// import React, { useState } from 'react';
// import { View, Text, TextInput, Button } from 'react-native';
// import { createStackNavigator } from '@react-navigation/stack';

// const Stack = createStackNavigator();

// const ShoppingCartScreen = ({ route,navigation }) => {
//   const { city, products } = route.params;

//   return (
//   <View>
//     {items.map((products, index) => (
//       <View key={index} style={{ flexDirection: 'row', alignItems: 'center' }}>
//         <Text>{products}</Text>
//         <TouchableOpacity onPress={() => handleRemoveItem(index)}>
//           <Text style={{ color: 'red', marginLeft: 10 }}>מחק</Text>
//         </TouchableOpacity>
//       </View>
//     ))}
    


    
//       <Text>City: {city}</Text>
//       <Text>Shopping Cart:</Text>
//       {products.map((product, index) => (
//         <Text key={index}>{product}</Text>
//       ))}
      
//        <Button
//         title="Check"
//         onPress={() => navigation.navigate('TableScreen')}
//       />
//     </View>
//   );
// };
// export default ShoppingCartScreen;
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Button } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

const ShoppingCartScreen = ({ route, navigation }) => {
  const [products, setProducts] = useState(route.params.products);

  const handleRemoveProduct = (index) => {
    const newProducts = [...products];
    newProducts.splice(index, 1);
    setProducts(newProducts);
  };

  return (
    <View>
      <Text>City: {route.params.city}</Text>
      <Text>Shopping Cart:</Text>
      {products.map((product, index) => (
        <View key={index} style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text>{product}</Text>
          <TouchableOpacity onPress={() => handleRemoveProduct(index)}>
            <Text style={{ color: 'red', marginLeft: 10 }}>Remove</Text>
          </TouchableOpacity>
        </View>
      ))}
      <Button
        title="Check"
        onPress={() => navigation.navigate('TableScreen')}
      />
    </View>
  );
};

export default ShoppingCartScreen;
