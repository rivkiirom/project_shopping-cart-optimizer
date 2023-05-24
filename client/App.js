import React from 'react';
import { Image, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import CityScreen from './City';
import ProductScreen from './Product';
import ShoppingCartScreen from './ShoppingCart';
import TableScreen from './Table';
import MapWithMarkers from './Z';
import HomeScreen from './IMG'
// import Try from './Try'
const Stack = createStackNavigator();
// const shoppingCenters = [
//   { name: 'Malha Mall', lat: 31.7517, lng: 35.1863 },
//   { name: 'Azrieli Mall Tel Aviv', lat: 32.0749, lng: 34.7913 },
//   { name: 'Azrieli Mall Modiin', lat: 31.8995, lng: 35.0149 },
//   { name: 'Dizengoff Center', lat: 32.077, lng: 34.7748 },
//   { name: 'Canyon Haifa Mall', lat: 32.7913, lng: 34.9878 },
//   { name: 'Mall of America', lat: 44.854, lng: -93.2422 },
//   { name: 'Westfield World Trade Center', lat: 40.7127, lng: -74.012 },
//   { name: 'Westfield Century City', lat: 34.0544, lng: -118.413 },
//   { name: 'BIG FASHION', lat: 31.7766348, lng: 34.6637991 }
// ];

const App = () => {
  return (
    // <MapWithMarkers places={shoppingCenters} />
    <NavigationContainer>
      <Stack.Navigator initialRouteName="CityScreen">
        <Stack.Screen name="CityScreen" component={CityScreen}
          
          options={{
            headerRight: () => (
              <Image
                source={require('./img.png')}
                style={{ width: 100, height: 50, marginRight: 10 }}
              />
            ),
            headerTitle: () => (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold' }}>City Screen</Text>
              </View>
            ),
          }} />
        <Stack.Screen name="ProductScreen" component={ProductScreen} 
             options={{
              headerRight: () => (
                <Image
                  source={require('./img.png')}
                  style={{ width: 100, height: 50, marginRight: 10 }}
                />
              ),
              headerTitle: () => (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Product Screen</Text>
                </View>
              ),
            }} />
        <Stack.Screen name="ShoppingCartScreen" component={ShoppingCartScreen}
              options={{
                headerRight: () => (
                  <Image
                    source={require('./img.png')}
                    style={{ width: 100, height: 50, marginRight: 10 }}
                  />
                ),
                headerTitle: () => (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 18, fontWeight: 'bold' }}>ShoppingCart Screen</Text>
                  </View>
                ),
              }}/>
        <Stack.Screen name="TableScreen" component={TableScreen} />
        {/* <Stack.Screen name="MapWithMarkers" component={MapWithMarkers} /> */}
        {/* <Stack.Screen name="Try" component={Try} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default App;
// import MapWithDirections from './Rezult';

// const App = () => {
//   const origin = { latitude: 37.78825, longitude: -122.4324 }; // מיקום התחלתי
//   const destination = { latitude: 37.3352, longitude: -122.0096 }; // מיקום יעד

//   return (
//     <View style={styles.container}>
//       <MapWithDirections origin={origin} destination={destination} />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

// export default App;