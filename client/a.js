import React, { useState } from 'react';
import { View, StyleSheet, Text, FlatList } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

const locations = [
  { id: 1, name: 'Location 1', latitude: 37.78825, longitude: -122.4324 },
  { id: 2, name: 'Location 2', latitude: 37.75825, longitude: -122.4624 },
  { id: 3, name: 'Location 3', latitude: 37.72825, longitude: -122.4924 },
];

const products = [
  { id: 1, name: 'Product 1' },
  { id: 2, name: 'Product 2' },
  { id: 3, name: 'Product 3' },
];

const MapWithList = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);

  const handleMarkerPress = location => {
    setSelectedLocation(location);
  };

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={{
        latitude: 37.78825,
        longitude: -122.4324,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      }}>
        {locations.map(location => (
          <Marker
            key={location.id}
            coordinate={{ latitude: location.latitude, longitude: location.longitude }}
            onPress={() => handleMarkerPress(location)}
          />
        ))}
      </MapView>
      <View style={styles.listContainer}>
        <Text style={styles.title}>Locations</Text>
        <FlatList
          data={locations}
          renderItem={({ item }) => (
            <Text style={styles.listItem}>{item.name}</Text>
          )}
          keyExtractor={item => item.id.toString()}
        />
        <Text style={styles.title}>Products</Text>
        <FlatList
          data={products}
          renderItem={({ item }) => (
            <Text style={styles.listItem}>{item.name}</Text>
          )}
          keyExtractor={item => item.id.toString()}
        />
      </View>
      {selectedLocation && (
        <View style={styles.selectedLocationContainer}>
          <Text style={styles.selectedLocationName}>{selectedLocation.name}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  map: {
    flex: 1,
  },
  listContainer: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  listItem: {
    fontSize: 16,
    marginBottom: 5,
  },
  selectedLocationContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 10,
  },
  selectedLocationName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default MapWithList;
