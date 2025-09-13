/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CustomFlatList from './src/flatlist';
import { RailItem } from './src/types';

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
    console.log(`Pressed ${railItem.title} from ${railTitle}`);
  };

  return (
    <View style={styles.container}>
      <CustomFlatList onRailItemPress={handleRailItemPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
