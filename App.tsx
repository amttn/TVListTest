/**
 * TV List Application with Navigation
 * Multiple list implementations with React Navigation
 *
 * @format
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/app/navigation/AppNavigator';
// Configure remote control for react-tv-space-navigation
import './src/shared/services/remote-control/configureRemoteControl';

function App() {
  return (
    <SafeAreaProvider>
      <AppNavigator />
    </SafeAreaProvider>
  );
}

export default App;
