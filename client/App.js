// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';
// import SignUp from './SignUp'
// import ShoppingCartForm from './ShoppingBasket'
// import LoginScreen from './SignIn'
// import TableScreen from './Table'
// import {NavigationContainer} from '@react-navigation/native';
// // import { createStackNavigator } from 'react-navigation-stack';
// // import HomeScreen from './Home'
// export default function App() {
//   return (
//     <NavigationContainer>
//     <View style={styles.container}>
//       {/* <Text>Open up App.js to start working on your app!</Text> */}
//       {/* <StatusBar style="auto" /> */}
//       {/* <SignUp/>  */}
//       <LoginScreen/>
//       {/* <HomeScreen/> */}
//       {/* <TableScreen/> */}
//       {/* <ShoppingCartForm/> */}
//     </View>
//     </NavigationContainer>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,  
//     backgroundColor: 'gray',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import ShoppingCartForm from './ShoppingBasket';
import CityScreen from './City';
import ProductScreen from './Product';
import ShoppingCartScreen from './ShoppingCart';
import TableScreen from './Table';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
        <Stack.Navigator initialRouteName="CityScreen">
      <Stack.Screen name="CityScreen" component={CityScreen} />
      <Stack.Screen name="ProductScreen" component={ProductScreen} />
      <Stack.Screen name="ShoppingCartScreen" component={ShoppingCartScreen} />
      <Stack.Screen name="TableScreen" component={TableScreen} />
    </Stack.Navigator>
      {/* <Stack.Navigator> */}
        {/* <Stack.Screen name="Home" component={TableScreen} /> */}
        {/* <Stack.Screen name="ShoppingCartForm" component={ShoppingCartForm} /> */}
        {/* <Stack.Screen name="Table" component={TableScreen} /> */}
         {/* <SignUp/>  */}
      {/* </Stack.Navigator> */}
    </NavigationContainer>
  );
};  

export default App;