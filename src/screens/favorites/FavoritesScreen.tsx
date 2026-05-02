import React, { useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  TouchableOpacity, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useFavoritesStore } from '@/store';
import { AppNavigationProp } from '@/navigation/types';
import { Book } from '@/store/useFavoritesStore';
import BookCard from '@/components/BookCard';
import EmptyState from '@/components/EmptyState';

const FavoritesScreen: React.FC = () => {
  const { colors }     = useTheme();
  const navigation     = useNavigation<AppNavigationProp>();
  const favorites      = useFavoritesStore((s) => s.favorites);
  const clearFavorites = useFavoritesStore((s) => s.clearFavorites);

  const handlePress = useCallback(
    (book: Book) =>
      navigation.navigate('BookDetail', { bookKey: book.key, bookTitle: book.title }),
    [navigation]
  );

  const handleClear = () => {
    Alert.alert(
      'Clear Favorites',
      'Are you sure you want to remove all favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear All', style: 'destructive', onPress: clearFavorites },
      ]
    );
  };

  const s = styles(colors);

  // ── Empty State ────────────────────────────────────────────────────────────
  if (favorites.length === 0) {
    return (
      <SafeAreaView style={s.safe} edges={['top']}>
        <View style={s.header}>
          <View style={s.headerLeft}>
            <Ionicons name="heart" size={28} color={colors.primary} style={s.headerIcon} />
            <Text style={s.heading}>Favorites</Text>
          </View>
        </View>
        <EmptyState
          icon={<Ionicons name="heart-outline" size={64} color={colors.border} />}
          title="No favorites yet"
          message="Tap the heart icon on any book to save it here for quick access."
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe} edges={['top']}>

      {/* ── Header ── */}
      <View style={s.header}>
        <View style={s.headerLeft}>
          <Ionicons name="heart" size={26} color={colors.primary} style={s.headerIcon} />
          <View>
            <Text style={s.heading}>Favorites</Text>
            <Text style={s.count}>
              {favorites.length} book{favorites.length !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>

        <TouchableOpacity onPress={handleClear} style={s.clearBtn} activeOpacity={0.7}>
          <Ionicons name="trash-outline" size={15} color={colors.error} />
          <Text style={s.clearText}>Clear all</Text>
        </TouchableOpacity>
      </View>

      {/* ── Grid ── */}
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.key}
        numColumns={2}
        contentContainerStyle={s.grid}
        columnWrapperStyle={s.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={s.gridItem}>
            <BookCard book={item} onPress={handlePress} />
          </View>
        )}
        ListFooterComponent={<View style={{ height: 20 }} />}
      />

    </SafeAreaView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: c.background,
    },

    // Header
    header: {
      flexDirection:    'row',
      justifyContent:   'space-between',
      alignItems:       'center',
      paddingHorizontal: 20,
      paddingTop:       12,
      paddingBottom:    16,
      borderBottomWidth: 0.5,
      borderBottomColor: c.border,
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems:    'center',
      gap:           8,
    },
    headerIcon: {
      marginRight: 4,
    },
    heading: {
      fontSize:      26,
      fontWeight:    '800',
      color:         c.text,
      letterSpacing: -0.5,
    },
    count: {
      fontSize: 13,
      color:    c.textSecondary,
      marginTop: 1,
    },

    // Clear button
    clearBtn: {
      flexDirection:   'row',
      alignItems:      'center',
      gap:             5,
      paddingVertical: 7,
      paddingHorizontal: 12,
      borderRadius:    10,
      backgroundColor: c.surface,
      borderWidth:     1,
      borderColor:     c.border,
    },
    clearText: {
      fontSize:   13,
      color:      c.error,
      fontWeight: '600',
    },

    // Grid
    grid:     { paddingHorizontal: 16, paddingTop: 16 },
    row:      { justifyContent: 'space-between' },
    gridItem: { width: '48.5%', marginBottom: 18 },
  });

export default FavoritesScreen;