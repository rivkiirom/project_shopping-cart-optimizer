// import React, { useState, useEffect } from 'react';
// import { StyleSheet, View, Text, Button } from 'react-native';
// import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
// import GooglePlacesAutocomplete from 'react-google-places-autocomplete';

// const containerStyle = {
//   width: '100%',
//   height: 400,
// };

// const Try = (navigation) => {
//   const [value, setValue] = useState(null);
//   const [center, setCenter] = useState({ lat: -3.745, lng: -38.523 });
//   const [status, setStatus] = useState(null);
//   const [map, setMap] = useState(null);
//   const { isLoaded } = useJsApiLoader({
//     id: 'google-map-script',
    
//     googleMapsApiKey: 'AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw',
//   });

//   useEffect(() => {
//     if (map) {
//       const bounds = new window.google.maps.LatLngBounds(center);
//       map.fitBounds(bounds);
//     }
//   }, [map, center]);

//   const getLocation = () => {
//     if (!navigator.geolocation) {
//       setStatus('Geolocation is not supported by your browser');
//     } else {
//       setStatus('Locating...');
//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           setStatus(null);
//           setCenter({
//             lat: position.coords.latitude,
//             lng: position.coords.longitude,
//           });
//         },
//         () => {
//           setStatus('Unable to retrieve your location');
//         }
//       );
//     }
//   };

//   const onPlacesAutocompleteChange = (selectedPlace) => {
//     setCenter(selectedPlace.geometry.location);
//   };

//   const search = () => {
//     setCenter(value.geometry.location);
//   };
//   // const search = () => {
//   //   if (value && value.geometry  && value.geometry.location) {
//   //     setCenter(value.geometry.location);
//   //   }
//   // };
//   const onMapLoad = (map) => {
//     setMap(map);
//   };

//   const onMapUnmount = () => {
//     setMap(null);
//   };

//   return (
//     <View style={styles.container}>
//       <Button title="Get Location" onPress={getLocation} />
//       <Button title="search" onPress={search} />
//       <Text>הכנס עיר:</Text>
//       <GooglePlacesAutocomplete
//         apiKey="AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw"
//         autocompletionRequest={{
//           componentRestrictions: { country: 'il' },
//         }}
//         selectProps={{
//           value,
//           onChange: setValue,
//           onChange: onPlacesAutocompleteChange,
//         }}
//       />
//       {isLoaded ? (
//         <GoogleMap
//           mapContainerStyle={containerStyle}
//           center={center}
//           zoom={12}
//           onLoad={onMapLoad}
//           onUnmount={onMapUnmount}
//         >
//           <Marker position={center} />
//         </GoogleMap>
//       ) : (
//         <Text>Loading...</Text>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   text: {
//     fontSize: 20,
//     margin: 10,
//   },
// });

// export default Try;



import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Button } from 'react-native';
import { GoogleMap, useJsApiLoader, Marker, Loader, LoaderOptions } from '@react-google-maps/api';
import GooglePlacesAutocomwplete from 'react-google-places-autocomplete';

const containerStyle = {
  width: '100%',
  height: 400,
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

async function loadGoogleMaps(options) {
  if (window && window.google) return window.google;
  if (window && window._dk_google_maps_loader_cb) {
    await sleep(200);
    return loadGoogleMaps();
  }
  try {
    const loader = new Loader(this.googleMapsKey, {
      libraries: ["places"],
      ...options,
    });

    return loader.load();
  } catch (e) {
    console.log(e);
    setTimeout(loadGoogleMaps.bind(this) , 2000);
  }
};

const Try = (navigation) => {
  const [value, setValue] = useState(null);
  const [center, setCenter] = useState({ lat: -3.745, lng: -38.523 });
  const [status, setStatus] = useState(null);
  const [map, setMap] = useState(null);
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    
    googleMapsApiKey: 'AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw',
  });

  useEffect(() => {
    if (map) {
      const bounds = new window.google.maps.LatLngBounds(center);
      map.fitBounds(bounds);
    }
  }, [map, center]);

  const getLocation = () => {
    if (!navigator.geolocation) {
      setStatus('Geolocation is not supported by your browser');
    } else {
      setStatus('Locating...');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setStatus(null);
          setCenter({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          setStatus('Unable to retrieve your location');
        }
      );
    }
  };

  const onPlacesAutocompleteChange = (selectedPlace) => {
    setCenter(selectedPlace.geometry.location);
  };

  const search = () => {
    setCenter(value.geometry.location);
  };
  // const search = () => {
  //   if (value && value.geometry  && value.geometry.location) {
  //     setCenter(value.geometry.location);
  //   }
  // };
  const onMapLoad = (map) => {
    setMap(map);
  };

  const onMapUnmount = () => {
    setMap(null);
  };

  return (
    <View style={styles.container}>
      <Button title="Get Location" onPress={getLocation} />
      <Button title="search" onPress={search} />
      <Text>הכנס עיר:</Text>
      <GooglePlacesAutocomplete
        apiKey="AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw"
        autocompletionRequest={{
          componentRestrictions: { country: 'il' },
        }}
        selectProps={{
          value,
          onChange: setValue,
          onChange: onPlacesAutocompleteChange,
        }}
      />
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={12}
          onLoad={onMapLoad}
          onUnmount={onMapUnmount}
        >
          <Marker position={center} />
        </GoogleMap>
      ) : (
        <Text>Loading...</Text>
      )}
    </View>
  );
};

const styles = StyleSheet. create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 20,
    margin: 10,
  },
});

export default Try;






















// import React, { useState, useEffect } from 'react';
// import { StyleSheet, View, Text, Button } from 'react-native';
// import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
// import GooglePlacesAutocomplete from 'react-google-places-autocomplete';

// const containerStyle = {
//   width: '100%',
//   height: 400,
// };

// const tryyy = (navigation) => {
//   const [value, setValue] = useState(null);
//   const [center, setCenter] = useState({ lat: -3.745, lng: -38.523 });
//   const [status, setStatus] = useState(null);
//   const [map, setMap] = useState(null);
//   const { isLoaded } = useJsApiLoader({
//     id: 'google-map-script',
//     googleMapsApiKey: 'AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw',
//   });

//   useEffect(() => {
//     if (map) {
//       const bounds = new window.google.maps.LatLngBounds(center);
//       map.fitBounds(bounds);
//     }
//   }, [map, center]);

//   const getLocation = () => {
//     if (!navigator.geolocation) {
//       setStatus('Geolocation is not supported by your browser');
//     } else {
//       setStatus('Locating...');
//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           setStatus(null);
//           setCenter({
//             lat: position.coords.latitude,
//             lng: position.coords.longitude,
//           });
//         },
//         () => {
//           setStatus('Unable to retrieve your location');
//         }
//       );
//     }
//   };

//   const onPlacesAutocompleteChange = (selectedPlace) => {
//     setCenter(selectedPlace.geometry.location);
//   };

//   const search = () => {
//     setCenter(value.geometry.location);
//   };
//   // const search = () => {
//   //   if (value && value.geometry  && value.geometry.location) {
//   //     setCenter(value.geometry.location);
//   //   }
//   // };
//   const onMapLoad = (map) => {
//     setMap(map);
//   };w

//   const onMapUnmount = () => {
//     setMap(null);
//   };

//   return (
//     <View style={styles.container}>
//       <Button title="Get Location" onPress={getLocation} />
//       <Button title="search" onPress={search} />
//       <Text>הכנס עיר:</Text>
//       <GooglePlacesAutocomplete
//         apiKey="AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw"
//         autocompletionRequest={{
//           componentRestrictions: { country: 'il' },
//         }}
//         selectProps={{
//           value,
//           onChange: setValue,
//           onChange: onPlacesAutocompleteChange,
//         }}
//       />
//       {isLoaded ? (
//         <GoogleMap
//           mapContainerStyle={containerStyle}
//           center={center}
//           zoom={12}
//           onLoad={onMapLoad}
//           onUnmount={onMapUnmount}
//         >
//           <Marker position={center} />
//         </GoogleMap>
//       ) : (
//         <Text>Loading...</Text>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   text: {
//     fontSize: 20,
//     margin: 10,
//   },
// });
// export default tryyy;
// import React, { useState, useEffect } from 'react';
// import { StyleSheet, View, Text } from 'react-native';
// import MapView, { Marker } from 'react-native-maps';
// import Geocoder from 'react-native-geocoding';

// const tryyy = () => {
//   const [addresses, setAddresses] = useState([]);
//   const [markers, setMarkers] = useState([]);

//   useEffect(() => {
//     // Fetch addresses from API or other source
//     const fetchAddresses = async () => {
//       // ...
//       setAddresses([Ashdod]); // Set the addresses array with the fetched data
//     };
//     fetchAddresses();
//   }, []);

//   useEffect(() => {
//     // Convert addresses to coordinates and create markers
//     const convertAddressesToMarkers = async () => {
//       const markers = await Promise.all(
//         addresses.map(async (address) => {
//           try {
//             const response = await Geocoder.from(address);
//             const { lat, lng } = response.results[0].geometry.location;
//             return { address, coordinate: { latitude: lat, longitude: lng } };
//           } catch (error) {
//             console.error(error);
//             return null;
//           }
//         })
//       );
//       setMarkers(markers.filter((marker) => marker !== null));
//     };
//     convertAddressesToMarkers();
//   }, [addresses]);

//   return (
//     <View style={styles.container}>
//       <MapView style={styles.map} initialRegion={{ latitude: 37.78825, longitude: -122.4324, latitudeDelta: 0.0922, longitudeDelta: 0.0421 }}>
//         {markers.map((marker, index) => (
//           <Marker key={index} coordinate={marker.coordinate} title={marker.address} />
//         ))}
//       </MapView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   map: {
//     width: '100%',
//     height: '100%',
//   },
// });

// export default tryyy;