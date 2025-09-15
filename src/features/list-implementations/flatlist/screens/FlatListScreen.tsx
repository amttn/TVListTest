import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomFlatList from '../components/CustomFlatList';
import { RailItem } from '../../shared/types/listTypes';
import { useKeyPressDebouncer } from '../../../../shared';

'use memo';

const FlatListScreen: React.FC = () => {
  // Initialize key press debouncer for FlatList
  useKeyPressDebouncer({
    debounceTimeInMs: 250,
  });

  const handleRailItemPress = (railItem: RailItem, railTitle: string) => {
    console.log(`[FLATLIST] Pressed ${railItem.title} from ${railTitle}`);
  };

  return (
    <View style={styles.container}>
      <CustomFlatList onRailItemPress={handleRailItemPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});

export default FlatListScreen;
