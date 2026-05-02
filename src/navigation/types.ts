import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

// ─── Auth Stack ───────────────────────────────────────────────────────────────

export type AuthStackParamList = {
  Onboarding: undefined;
  Login: undefined;
};

// ─── App Stack ────────────────────────────────────────────────────────────────

export type AppStackParamList = {
  BottomTabs: undefined;
  BookDetail: { bookKey: string; bookTitle: string };
};

// ─── Bottom Tabs ──────────────────────────────────────────────────────────────

export type BottomTabParamList = {
  Home: undefined;
  Library: undefined;
  Favorites: undefined;
  ReadingList: undefined;
  Search: undefined;
  Settings: undefined;
};

// ─── Navigation Prop Helpers ──────────────────────────────────────────────────

export type AuthNavigationProp = NativeStackNavigationProp<AuthStackParamList>;
export type AppNavigationProp  = NativeStackNavigationProp<AppStackParamList>;
export type TabNavigationProp  = BottomTabNavigationProp<BottomTabParamList>;