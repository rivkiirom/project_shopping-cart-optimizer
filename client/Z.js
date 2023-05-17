
// import React, { useState, useEffect } from 'react';
// import { StyleSheet, View, Text } from 'react-native';
// import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

// const containerStyle = {
//   width: '100%',
//   height: '100%',
// };

// const center = {
//   lat: 32.0853,
//   lng: 34.7818,
// };

// function MapWithMarkers() {
//   const [map, setMap] = useState(null);
//   const [parkingData, setParkingData] = useState([]);

//   const { isLoaded } = useJsApiLoader({
//     id: 'google-map-script',
//     googleMapsApiKey: 'AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw',
//   });

//   useEffect(() => {
//     fetchParkingData();
//   }, []);

//   const fetchParkingData = async () => {
//     const response = await fetch(
//       `https://api.openstreetmap.org/api/0.6/map?bbox=${center.lng - 0.01},${center.lat - 0.01},${center.lng + 0.01},${center.lat + 0.01}`
//     );
//     const data = await response.text();
//     const parser = new DOMParser();
//     const xml = parser.parseFromString(data, 'application/xml');
//     const nodes = xml.getElementsByTagName('node');
//     const parkingNodes = Array.from(nodes).filter((node) => {
//       const tags = node.getElementsByTagName('tag');
//       const isParking = Array.from(tags).some((tag) => tag.getAttribute('k') === 'amenity' && tag.getAttribute('v') === 'parking');
//       const isCapacity = Array.from(tags).some((tag) => tag.getAttribute('k') === 'capacity');
//       return isParking && isCapacity;
//     });
//     const parkingData = parkingNodes.map((node) => {
//       const tags = node.getElementsByTagName('tag');
//       const nameTag = Array.from(tags).find((tag) => tag.getAttribute('k') === 'name');
//       const name = nameTag ? nameTag.getAttribute('v') : '';
//       const capacityTag = Array.from(tags).find((tag) => tag.getAttribute('k') === 'capacity');
//       const capacity = capacityTag ? capacityTag.getAttribute('v') : '';
//       const lat = node.getAttribute('lat');
//       const lng = node.getAttribute('lon');
//       return { name, capacity, lat, lng };
//     });
//     setParkingData(parkingData);
//   };

//   const onMapLoad = (map) => {
//     setMap(map);
//   };

//   const onMapUnmount = () => {
//     setMap(null);
//   };

//   return (
//     <View style={styles.container}>
//       {isLoaded ? (
//         <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={14} onLoad={onMapLoad} onUnmount={onMapUnmount}>
//           {parkingData.map((data) => (
//             <Marker key={`${data.lat}-${data.lng}`} position={{ lat: parseFloat(data.lat), lng: parseFloat(data.lng) }} />
//           ))}
//         </GoogleMap>
//       ) : (
//         <Text>Loading...</Text>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

// export default MapWithMarkers;

import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList } from 'react-native';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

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
    googleMapsApiKey: 'AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw',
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