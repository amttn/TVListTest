import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomSpatialNavigation from '../components/CustomSpatialNavigation';

'use memo';

const SpatialScreen: React.FC = () => {

  return (
    <View style={styles.container}>
      <CustomSpatialNavigation />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});

export default SpatialScreen;
