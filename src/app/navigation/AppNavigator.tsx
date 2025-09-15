import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { HomeScreen } from '../../features/home';
import { FlatListScreen } from '../../features/list-implementations/flatlist';
import { FlashListScreen } from '../../features/list-implementations/flashlist';
import { SpatialScreen } from '../../features/list-implementations/spatial';
import { tvNormalize } from '../../shared';

'use memo';

const Tab = createBottomTabNavigator();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#1a1a1a',
            borderTopColor: '#333333',
            borderTopWidth: tvNormalize(1),
            height: tvNormalize(80),
            paddingBottom: tvNormalize(10),
            paddingTop: tvNormalize(10),
          },
          tabBarActiveTintColor: '#4CAF50',
          tabBarInactiveTintColor: '#888888',
          tabBarLabelStyle: {
            fontSize: tvNormalize(16),
            fontWeight: '600',
          },
          tabBarIconStyle: {
            display: 'none', // Hide icons for TV interface
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text style={{
                fontSize: tvNormalize(16),
                fontWeight: focused ? 'bold' : '600',
                color: focused ? '#4CAF50' : '#888888',
              }}>
                Home
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="FlatList"
          component={FlatListScreen}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text style={{
                fontSize: tvNormalize(16),
                fontWeight: focused ? 'bold' : '600',
                color: focused ? '#4CAF50' : '#888888',
              }}>
                FlatList
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="FlashList"
          component={FlashListScreen}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text style={{
                fontSize: tvNormalize(16),
                fontWeight: focused ? 'bold' : '600',
                color: focused ? '#4CAF50' : '#888888',
              }}>
                FlashList
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Spatial"
          component={SpatialScreen}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text style={{
                fontSize: tvNormalize(16),
                fontWeight: focused ? 'bold' : '600',
                color: focused ? '#4CAF50' : '#888888',
              }}>
                Spatial
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
