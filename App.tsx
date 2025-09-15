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
import { useKeyPressDebouncer } from './src/hooks/useKeyPressDebouncer';
// Configure remote control for react-tv-space-navigation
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
  // Initialize key press debouncer optimized for spatial navigation
  useKeyPressDebouncer({
    upDownDebounceTimeInMs: 200,    // Fast response for vertical navigation
    leftRightDebounceTimeInMs: 100, // Very responsive for horizontal navigation
  });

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
