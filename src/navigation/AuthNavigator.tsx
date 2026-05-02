import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from './types';

// ─── Screens ─────────────────────────────────────────────────────────────────
// Lazily imported to keep the initial bundle lean
import LoginScreen     from '@/screens/auth/LoginScreen';
import OnboardingScreen from '@/screens/auth/OnboardingScreen';

// ─── Stack Instance ───────────────────────────────────────────────────────────

const Stack = createNativeStackNavigator<AuthStackParamList>();

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * AuthNavigator
 *
 * Handles all pre-authentication screens.
 * Rendered by RootNavigator when `isAuthenticated === false`.
 *
 * Flow:
 *   Onboarding (first launch) ──▶ Login ──▶ [RootNavigator swaps to AppNavigator]
 *
 * The stack uses a fade animation to feel cinematic without being jarring.
 */
const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{
        headerShown: false,          // Full-bleed auth screens — no header chrome
        animation: 'fade',           // Cinematic cross-fade between auth screens
        contentStyle: { backgroundColor: 'transparent' },
      }}
    >
      {/* Onboarding: shown on first launch or after logout */}
      <Stack.Screen
        name="Onboarding"
        component={OnboardingScreen}
        options={{
          // Disable swipe-back from onboarding — user must tap through
          gestureEnabled: false,
        }}
      />

      {/* Login: credential entry, calls DummyJSON /auth/login */}
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{
          animation: 'slide_from_bottom',   // Sheet-like entrance for login
          gestureEnabled: true,
        }}
      />
    </Stack.Navigator>
  );
};

export default AuthNavigator;