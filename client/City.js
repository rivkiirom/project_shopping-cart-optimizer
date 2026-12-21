import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const CityScreen = ({ navigation }) => {
  const [location, setLocation] = useState('');
  const [distance, setDistance] = useState('');
  const burgundy = 'rgb(200, 0, 30)';
  const handleContinue = () => {
    // בדיקה שהשדות אינם ריקים
    if (location.length === 0 || distance.length === 0) {
      return;
    }

    // מעבר למסך הבא עם המידע המתאים
    navigation.navigate('ProductScreen', { location, distance });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter Location:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Location"
        value={location}
        onChangeText={(text) => setLocation(text)}
      />

      <Text style={styles.title}>Enter Distance:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Distance"
        value={distance}
        onChangeText={(text) => setDistance(text)}
      />

      <Button
        title="Continue"
        disabled={location.length === 0 || distance.length === 0}
        onPress={handleContinue}
        color={burgundy}
      />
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

export default CityScreen;
