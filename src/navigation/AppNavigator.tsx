import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppStackParamList } from './types';
import BottomTabNavigator from './BottomTabNavigator';
import BookDetailScreen   from '@/screens/details/BookDetailScreen';

const Stack = createNativeStackNavigator<AppStackParamList>();

/**
 * AppNavigator — wraps the bottom tab navigator and any full-screen
 * modals/stacks that sit above the tabs (e.g. BookDetail).
 *
 * BookDetail slides in from the right over the tab bar for a native feel.
 */
const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BottomTabs" component={BottomTabNavigator} />
      <Stack.Screen
        name="BookDetail"
        component={BookDetailScreen}
        options={{
          headerShown: true,
          headerTransparent: true,
          headerBlurEffect: 'regular',  // iOS glassmorphism header
          headerTitle: '',
          headerBackTitle: 'Back',
          animation: 'slide_from_right',
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;