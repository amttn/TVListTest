/**
 * TV List Implementation Selector App
 * Choose between FlatList, FlashList, or future implementations
 *
 * @format
 */

import React, { useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Pressable, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CustomFlatList from './src/flatlist';
import CustomFlashList from './src/flashlist';
import SelectionScreen, { ListImplementation } from './src/screens/SelectionScreen';
import { RailItem } from './src/types';
import tvNormalize from './src/utils/tvNormalize';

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
  const [selectedImplementation, setSelectedImplementation] = useState<ListImplementation | null>(null);

  const handleRailItemPress = (railItem: RailItem, railTitle: string) => {
    console.log(`[${selectedImplementation?.toUpperCase()}] Pressed ${railItem.title} from ${railTitle}`);
  };

  const handleBackToSelection = () => {
    setSelectedImplementation(null);
  };

  const handleImplementationSelect = (implementation: ListImplementation) => {
    setSelectedImplementation(implementation);
  };

  // Show selection screen if no implementation is selected
  if (!selectedImplementation) {
    return <SelectionScreen onSelect={handleImplementationSelect} />;
  }

  // Render the selected implementation
  return (
    <View style={styles.container}>
      {/* Back button */}
      <Pressable style={styles.backButton} onPress={handleBackToSelection}>
        <Text style={styles.backButtonText}>← Back to Selection</Text>
        <Text style={styles.currentImplementation}>
          Current: {selectedImplementation === 'flatlist' ? 'FlatList' : 'FlashList'}
        </Text>
      </Pressable>

      {/* Render selected implementation */}
      {selectedImplementation === 'flatlist' ? (
        <CustomFlatList onRailItemPress={handleRailItemPress} />
      ) : (
        <CustomFlashList onRailItemPress={handleRailItemPress} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    position: 'absolute',
    top: tvNormalize(20),
    left: tvNormalize(20),
    zIndex: 1000,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: tvNormalize(20),
    paddingVertical: tvNormalize(12),
    borderRadius: tvNormalize(8),
    borderWidth: tvNormalize(1),
    borderColor: '#333333',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: tvNormalize(16),
    fontWeight: 'bold',
  },
  currentImplementation: {
    color: '#4CAF50',
    fontSize: tvNormalize(14),
    marginTop: tvNormalize(4),
  },
});

export default App;
