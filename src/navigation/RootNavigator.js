import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { enableScreens } from 'react-native-screens';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import AuthStack from './AuthStack';
import AppTabs from './AppTabs';

enableScreens();

function LoadingView() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#050505',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ActivityIndicator size="large" color="#f5f5f5" />
    </View>
  );
}

export default function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingView />;
  }

  return (
    <NavigationContainer>
      {user ? <AppTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
