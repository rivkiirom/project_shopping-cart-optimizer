import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
const DATA = [
  { id: '1', name: 'יש חסד', price: 25 ,shop: 'יוחננוף',sale: 5,addressOfTheStore:'רשבי5'},
  { id: '2', name: 'אושר עד', price: 30 ,shop: 'יוחננוף',sale: 5,addressOfTheStore:'רשבי5'},
  { id: '3', name: 'מכולת ', price: 20, shop: 'יוחננוף',sale: 5,addressOfTheStore:'רשבי5'},
];

const TableScreen = () => {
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
