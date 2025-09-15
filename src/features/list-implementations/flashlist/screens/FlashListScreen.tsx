import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomFlashList from '../components/CustomFlashList';
import { RailItem } from '../../shared/types/listTypes';
import { useKeyPressDebouncer } from '../../../../shared';

'use memo';

const FlashListScreen: React.FC = () => {
  // Initialize key press debouncer for FlashList
  useKeyPressDebouncer({
    debounceTimeInMs: 200,
  });

  const handleRailItemPress = (railItem: RailItem, railTitle: string) => {
    console.log(`[FLASHLIST] Pressed ${railItem.title} from ${railTitle}`);
  };

  return (
    <View style={styles.container}>
      <CustomFlashList onRailItemPress={handleRailItemPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});

export default FlashListScreen;
