import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomSpatialNavigation from '../components/CustomSpatialNavigation';
import { RailItem } from '../../shared/types/listTypes';
import { useKeyPressDebouncer } from '../../../../shared';

'use memo';

const SpatialScreen: React.FC = () => {
  // Initialize key press debouncer for Spatial Navigation
  useKeyPressDebouncer({
    debounceTimeInMs: 150,
  });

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
