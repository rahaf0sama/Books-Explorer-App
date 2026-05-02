import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { BottomTabParamList } from './types';
import { useTheme } from '@/hooks/useTheme';

// ─── Screens ──────────────────────────────────────────────────────────────────
import HomeScreen        from '@/screens/home/HomeScreen';
import FavoritesScreen   from '@/screens/favorites/FavoritesScreen';
import ReadingListScreen from '@/screens/reading/ReadingListScreen';
import SearchScreen      from '@/screens/search/SearchScreen';
import SettingsScreen    from '@/screens/settings/SettingsScreen';
import LibraryScreen from '@/screens/library/LibraryScreen';

const Tab = createBottomTabNavigator<BottomTabParamList>();

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

const getIcon = (
  routeName: keyof BottomTabParamList,
  focused: boolean
): IoniconName => {
  const icons: Record<keyof BottomTabParamList, [IoniconName, IoniconName]> = {
    Home:        ['home',           'home-outline'],
    Favorites:   ['heart',          'heart-outline'],
    ReadingList: ['book',           'book-outline'],
    Search:      ['search',         'search-outline'],
    Library:     ['library',        'library-outline'],
    Settings:    ['settings-sharp', 'settings-outline'],
  };
  const [active, inactive] = icons[routeName];
  return focused ? active : inactive;
};

// ─── Cast screens to any to bypass strict navigation prop typing ───────────────
const Home        = HomeScreen        as React.ComponentType<any>;
const Favorites   = FavoritesScreen   as React.ComponentType<any>;
const ReadingList = ReadingListScreen as React.ComponentType<any>;
const Search      = SearchScreen      as React.ComponentType<any>;
const Settings    = SettingsScreen    as React.ComponentType<any>;
const Library     = LibraryScreen     as React.ComponentType<any>;
const BottomTabNavigator = () => {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown:             false,
        tabBarActiveTintColor:   colors.primary,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor:  colors.border,
          borderTopWidth:  0.5,
          paddingBottom:   6,
          height:          60,
        },
        tabBarLabelStyle: {
          fontSize:   11,
          fontWeight: '500',
          marginTop:  -4,
        },
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons
            name={getIcon(route.name as keyof BottomTabParamList, focused)}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="Home"        component={Home}        />
      <Tab.Screen name="Library" component={Library} />
      <Tab.Screen name="Favorites"   component={Favorites}   />
      <Tab.Screen
        name="ReadingList"
        component={ReadingList}
        options={{ tabBarLabel: 'Reading' }}
      />
      <Tab.Screen name="Search"      component={Search}      />
      <Tab.Screen name="Settings"    component={Settings}    />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;