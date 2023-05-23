// import React, { useState, useEffect } from 'react';
// import MapView, { Marker, Polyline } from 'react-native-maps';
// import MapViewDirections from 'react-native-maps-directions';

// const MapWithDirections = ({ origin, destination }) => {
//   const [coordinates, setCoordinates] = useState([]);

//   useEffect(() => {
//     setCoordinates([origin, destination]);
//   }, [origin, destination]);

//   return (
//     <MapView
//       style={{ flex: 1 }}
//       region={{
//         latitude: (origin.latitude + destination.latitude) / 2,
//         longitude: (origin.longitude + destination.longitude) / 2,
//         latitudeDelta: Math.abs(origin.latitude - destination.latitude) * 1.2,
//         longitudeDelta: Math.abs(origin.longitude - destination.longitude) * 1.2,
//       }}
//     >
//       <Marker coordinate={origin} title="Origin" />
//       <Marker coordinate={destination} title="Destination" />
//       <Polyline coordinates={coordinates} strokeWidth={4} strokeColor="blue" />
//       <MapViewDirections
//         origin={origin}
//         destination={destination}
//         apikey={AIzaSyDbjc_gQ3Pk4GbyXvkgL1tFpBy_3xZPhNw}
//         strokeWidth={4}
//         strokeColor="red"
//       />
//     </MapView>
//   );
// };

// export default MapWithDirections;