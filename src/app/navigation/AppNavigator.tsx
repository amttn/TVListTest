import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen } from '../../features/home';
import { FlatListScreen } from '../../features/list-implementations/flatlist';
import { FlashListScreen } from '../../features/list-implementations/flashlist';
import { SpatialScreen } from '../../features/list-implementations/spatial';

'use memo';

const Stack = createStackNavigator();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />
        <Stack.Screen
          name="FlatList"
          component={FlatListScreen}
        />
        <Stack.Screen
          name="FlashList"
          component={FlashListScreen}
        />
        <Stack.Screen
          name="Spatial"
          component={SpatialScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
