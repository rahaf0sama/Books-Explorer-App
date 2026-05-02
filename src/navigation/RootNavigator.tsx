import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { useAuthStore } from '@/store';
import AuthNavigator from './AuthNavigator';
import AppNavigator  from './AppNavigator';

/**
 * RootNavigator — the single source of truth for routing.
 *
 * Pattern:
 *   isAuthenticated ──▶ <AppNavigator />   (protected screens)
 *   !isAuthenticated ──▶ <AuthNavigator /> (login/onboarding)
 *
 * Because useAuthStore is persisted to AsyncStorage, the user stays
 * logged in across app restarts — no loading flash.
 *
 * When `isLoading` is true (hydrating from AsyncStorage on cold start),
 * we render a neutral splash to avoid a navigation flicker.
 */
const RootNavigator: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuthStore();

  // Hydration guard: AsyncStorage read is async — show nothing until resolved
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

export default RootNavigator;