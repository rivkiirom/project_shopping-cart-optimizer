import React from 'react';
import { FlatList, StyleSheet, Text, View, Button } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack'; 
const ShoppingCenters = [
    { name: 'Malha Mall', lat: 31.7517, lng: 35.1863 },
    { name: 'Azrieli Mall Tel Aviv', lat: 32.0749, lng: 34.7913 },
    { name: 'Azrieli Mall Modiin', lat: 31.8995, lng: 35.0149 },
    { name: 'Dizengoff Center', lat: 32.077, lng: 34.7748 },
    { name: 'Canyon Haifa Mall', lat: 32.7913, lng: 34.9878 },
    { name: 'Mall of America', lat: 44.854, lng: -93.2422 },
    { name: 'Westfield World Trade Center', lat: 40.7127, lng: -74.012 },
    { name: 'Westfield Century City', lat: 34.0544, lng: -118.413 },
    { name: 'BIG FASHION', lat: 31.7766348, lng: 34.6637991 }
  ];
const DATA = [
  { id: '1', name: 'יש חסד', price: 25, shop: 'יוחננוף', sale: 5, addressOfTheStore: 'רשבי5' },
  { id: '2', name: 'אושר עד', price: 30, shop: 'יוחננוף', sale: 5, addressOfTheStore: 'רשבי5' },
  { id: '3', name: 'מכולת ', price: 20, shop: 'יוחננוף', sale: 5, addressOfTheStore: 'רשבי5' },
];
const Stack = createStackNavigator();
const TableScreen = ({ navigation }) => {
 
  const renderHeader = () => (
    <View style={styles.row}>
      <View style={[styles.column, { flex: 1 }]}>
        <Text style={styles.title}>מחיר</Text>
      </View>
      <View style={[styles.column, { flex: 1 }]}>
        <Text style={styles.title}>מבצע</Text>
      </View>
      <View style={[styles.column, { flex: 1 }]}>
        <Text style={styles.title}>כתובת החנות</Text>
      </View>
      <View style={[styles.column, { flex: 1 }]}>
        <Text style={styles.title}>שם החנות</Text>
      </View>
      <View style={[styles.column, { flex: 1 }]}>
        <Text style={styles.title}>רשת</Text>
      </View>
    </View>
  );

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <View style={[styles.column, { flex: 1 }]}>
        <Text>{item.price}</Text>
      </View>
      <View style={[styles.column, { flex: 1 }]}>
        <Text>{item.sale}</Text>
      </View>
      <View style={[styles.column, { flex: 1 }]}>
        <Text>{item.addressOfTheStore}</Text>
      </View>
      <View style={[styles.column, { flex: 1 }]}>
        <Text>{item.name}</Text>
      </View>
      <View style={[styles.column, { flex: 1 }]}>
        <Text>{item.shop}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {renderHeader()}
      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
      <Button
        title="Continue"
        onPress={() => navigation.navigate('MapWithMarkers',{places: ShoppingCenters})}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    marginBottom: 10,
    padding: 10,
  },
  column: {
    marginHorizontal: 5,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 51,
  },
});

export default TableScreen;