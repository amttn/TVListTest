/**
 * TV List FlashList Implementation
 * High-performance list component optimized for Android TV
 *
 * @format
 */

import React from 'react';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CustomFlashList from './src/flashlist';
import { RailItem } from './src/types';
import { useKeyPressDebouncer } from './src/hooks/useKeyPressDebouncer';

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
  // Initialize key press debouncer with AstroGO-like settings
  useKeyPressDebouncer({
    upDownDebounceTimeInMs: 300,    // 300ms debounce for vertical navigation
    leftRightDebounceTimeInMs: 150, // 150ms debounce for horizontal navigation (faster for rail browsing)
  });

  const handleRailItemPress = (railItem: RailItem, railTitle: string) => {
    console.log(`[FLASHLIST] Pressed ${railItem.title} from ${railTitle}`);
  };

  return <CustomFlashList onRailItemPress={handleRailItemPress} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
