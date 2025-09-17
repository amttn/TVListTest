import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SpatialScreen } from '../../features/list-implementations/spatial';
import { LeanbackScreen } from '../../features/list-implementations/leanback';

'use memo';

const Stack = createStackNavigator();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="Leanback"
      >
        <Stack.Screen
          name="Leanback"
          component={LeanbackScreen}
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
