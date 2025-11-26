import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import HomeScreen from '../../screens/HomeScreen';
import SearchScreen from '../../screens/SearchScreen';
import MessagesScreen from '../../screens/MessagesScreen';
import RoomsScreen from '../../screens/RoomsScreen';
import ProfileScreen from '../../screens/ProfileScreen';
import ROUTES from './routeNames';

const Tab = createBottomTabNavigator();

const ICONS = {
  [ROUTES.APP.FEED]: '🏠',
  [ROUTES.APP.EXPLORE]: '🔍',
  [ROUTES.APP.MESSAGES]: '💬',
  [ROUTES.APP.ROOMS]: '🛰️',
  [ROUTES.APP.PROFILE]: '👤',
};

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#050505',
          borderTopColor: '#1e1e1e',
        },
        tabBarShowLabel: false,
        tabBarIcon: ({ color, size }) => (
          <Text style={{ color, fontSize: size }}>{ICONS[route.name]}</Text>
        ),
        tabBarActiveTintColor: '#f5f5f5',
        tabBarInactiveTintColor: '#777',
      })}
    >
      <Tab.Screen name={ROUTES.APP.FEED} component={HomeScreen} />
      <Tab.Screen name={ROUTES.APP.EXPLORE} component={SearchScreen} />
      <Tab.Screen name={ROUTES.APP.MESSAGES} component={MessagesScreen} />
      <Tab.Screen name={ROUTES.APP.ROOMS} component={RoomsScreen} />
      <Tab.Screen name={ROUTES.APP.PROFILE} component={ProfileScreen} />
    </Tab.Navigator>
  );
}
