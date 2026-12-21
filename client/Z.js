import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList } from 'react-native';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { GOOGLE_MAPS_KEY } from './secrets';

const containerStyle = {
  width: '100%',
  height: '100%',
};
const center = {
  lat: 32.0853,
  lng: 34.7818,
};
  function MapWithMarkers({ navigation, ...places }) {
  const [map, setMap] = useState(null);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'GOOGLE_MAPS_KEY',
  });

  const onMapLoad = (map) => {
    setMap(map);
  };

  const onMapUnmount = () => {
    setMap(null);
  };

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.name}>{item.name}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        {isLoaded ? (
          <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={2} onLoad={onMapLoad} onUnmount={onMapUnmount}>
            {places.map((place) => (
              <Marker key={`${place.lat}-${place.lng}`} position={{ lat: parseFloat(place.lat), lng: parseFloat(place.lng) }} />
            ))}
          </GoogleMap>
        ) : (
          <Text>Loading...</Text>
        )}
      </View>
      <View style={styles.tableContainer}>
        <FlatList data={places} renderItem={renderItem} keyExtractor={(item) => `${item.lat}-${item.lng}`} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapContainer: {
    flex: 1,
  },
  tableContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  name: {
    flex: 1,
    fontWeight: 'bold',
  },
});

export default MapWithMarkers;
