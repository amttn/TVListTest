/**
 * TV List Spatial Navigation Implementation
 * Advanced TV navigation using react-tv-space-navigation
 *
 * @format
 */

import React from 'react';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CustomSpatialNavigation from './src/spatial';
import { RailItem } from './src/types';
import './src/remote-control/configureRemoteControl';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const handleRailItemPress = (railItem: RailItem, railTitle: string) => {
    console.log(`[SPATIAL] Pressed ${railItem.title} from ${railTitle}`);
  };

  return <CustomSpatialNavigation onRailItemPress={handleRailItemPress} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
