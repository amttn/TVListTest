import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomSpatialNavigation from '../components/CustomSpatialNavigation';
import { RailItem } from '../../shared/types/listTypes';

'use memo';

const SpatialScreen: React.FC = () => {

  const handleRailItemPress = (railItem: RailItem, railTitle: string) => {
    console.log(`[SPATIAL] Pressed ${railItem.title} from ${railTitle}`);
  };

  return (
    <View style={styles.container}>
      <CustomSpatialNavigation onRailItemPress={handleRailItemPress} />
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
