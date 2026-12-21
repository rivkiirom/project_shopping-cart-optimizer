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
const Stack = createStackNavigator();

const App = () => {
  return (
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
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default App;
