import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

const CityScreen = ({ navigation }) => {
  const [city, setCity] = useState('');

  return (
    <View>
      <Text>Enter City:</Text>
      <TextInput
        placeholder="Enter City"
        value={city}
        onChangeText={(text) => setCity(text)}
      />
      <Button
        title="Continue"
        disabled={city.length === 0}
        onPress={() => navigation.navigate('ProductScreen', { city })}
      />
    </View>
  );
};
export default CityScreen;