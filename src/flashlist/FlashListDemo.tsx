/**
 * FlashList Demo Component
 * Demonstrates the FlashList implementation for TV apps
 */

import React from 'react';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CustomFlashList from './index';
import { RailItem } from '../types';

function FlashListDemo() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <FlashListContent />
    </SafeAreaProvider>
  );
}

function FlashListContent() {
  const handleRailItemPress = (railItem: RailItem, railTitle: string) => {
    console.log(`FlashList: Pressed ${railItem.title} from ${railTitle}`);
  };

  return (
    <View style={styles.container}>
      <CustomFlashList onRailItemPress={handleRailItemPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default FlashListDemo;
