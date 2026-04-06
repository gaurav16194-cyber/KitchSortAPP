import React, { useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

export default function WorkerTracking() {
  // Mock Coordinates
  const [kitchenLocation] = useState({ latitude: 23.1147, longitude: 72.5843 }); // Near your location
  const [workerLocation] = useState({ latitude: 23.1200, longitude: 72.5900 });

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 23.1147,
          longitude: 72.5843,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
      >
        {/* The Restaurant Marker */}
        <Marker 
          coordinate={kitchenLocation} 
          title="KitchSort: My Kitchen" 
          pinColor="blue" 
        />

        {/* The Worker Marker (Chef moving toward the kitchen) */}
        <Marker 
          coordinate={workerLocation} 
          title="Chef Rahul" 
          description="5 mins away"
        >
            <View style={styles.workerMarker}>
                <Text>👨‍🍳</Text>
            </View>
        </Marker>

        {/* Visual path between them */}
        <Polyline
          coordinates={[workerLocation, kitchenLocation]}
          strokeColor="#FF5733"
          strokeWidth={3}
          lineDashPattern={[5, 5]}
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: Dimensions.get('window').width, height: Dimensions.get('window').height },
  workerMarker: { backgroundColor: '#fff', padding: 5, borderRadius: 20, borderWidth: 1, borderColor: '#ccc' }
});