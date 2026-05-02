import React, { useEffect, useCallback } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppStackParamList } from '@/navigation/types';
import { useTheme } from '@/hooks/useTheme';
import { useBookStore } from '@/store/useBookStore';
import { useAuthStore } from '@/store';
import BookCard from '@/components/BookCard';
import SkeletonLoader from '@/components/SkeletonLoader';
import SectionHeader from '@/components/SectionHeader';
import { Book } from '@/store/useFavoritesStore';
import { getGreeting } from '@/utils/helpers';

type Props = NativeStackScreenProps<AppStackParamList, 'BottomTabs'>;

// ─── Component ────────────────────────────────────────────────────────────────

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useTheme();
  const { user }   = useAuthStore();

  const {
    trending, newReleases, popular,
    isTrendingLoading, isNewLoading, isPopularLoading,
    fetchAll, refreshAll, isRefreshing,
    setSelectedBook,
  } = useBookStore();

  // Fetch all sections on first mount
  useEffect(() => {
    fetchAll();
  }, []);

  /**
   * Stores the tapped book in the global store before navigating,
   * so BookDetailScreen can access the full book object (including cover_id)
   * even if the book isn't in Favorites or Reading List yet.
   */
  const handleBookPress = useCallback(
    (book: Book) => {
      setSelectedBook(book);
      navigation.navigate('BookDetail', {
        bookKey:   book.key,
        bookTitle: book.title,
      });
    },
    [navigation, setSelectedBook]
  );

  const s = styles(colors);

  // ─── Section renderer ──────────────────────────────────────────────────────


const renderSection = (
  title:      string,
  subtitle:   string,
  books:      Book[],
  isLoading:  boolean,
  icon:       React.ComponentProps<typeof Ionicons>['name'],
  iconColor:  string,
) => (
  <View style={s.section}>
    <SectionHeader
      title={title}
      subtitle={subtitle}
      icon={icon}
      iconColor={iconColor}
    />
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={s.horizontalList}
      decelerationRate="fast"
      snapToInterval={162}
    >
      {isLoading
        ? Array.from({ length: 5 }).map((_, i) => (
            <SkeletonLoader
              key={i}
              width={148}
              height={226}
              borderRadius={12}
              style={{ marginRight: 14 }}
            />
          ))
        : books.map((book) => (
            <BookCard key={book.key} book={book} onPress={handleBookPress} />
          ))}
    </ScrollView>
  </View>
);

  // ──────────────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView
        style={s.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refreshAll}
            tintColor={colors.primary}
          />
        }
      >

        {/* ── Greeting header ── */}
        <View style={s.greetingWrap}>
          <View style={s.greetingTextWrap}>
            <Text style={s.greeting}>
              {getGreeting()}, {user?.firstName ?? 'Reader'} 👋
            </Text>
            <Text style={s.greetingSubtitle}>What will you explore today?</Text>
          </View>

          {/* Search shortcut */}
          <View style={s.searchShortcut}>
            <Ionicons name="search" size={20} color={colors.primary} />
          </View>
        </View>

        {/* ── Stats strip ── */}
        <View style={s.statsStrip}>
          <View style={s.statItem}>
            <Ionicons name="library-outline" size={18} color={colors.primary} />
            <Text style={s.statText}>Open Library</Text>
          </View>
          <View style={s.statDivider} />
          <View style={s.statItem}>
            <Ionicons name="globe-outline" size={18} color={colors.primary} />
            <Text style={s.statText}>Millions of books</Text>
          </View>
          <View style={s.statDivider} />
          <View style={s.statItem}>
            <Ionicons name="flash-outline" size={18} color={colors.primary} />
            <Text style={s.statText}>Live data</Text>
          </View>
        </View>

        {/* ── Sections ── */}
    {renderSection(
  'Trending',
  'Most-read right now',
  trending,
  isTrendingLoading,
  'flame',           // icon
  '#EF4444',         // red
)}

{renderSection(
  'New Releases',
  'Fresh off the press',
  newReleases,
  isNewLoading,
  'sparkles',        // icon
  '#F59E0B',         // amber
)}

{renderSection(
  'Popular Classics',
  'Timeless reads',
  popular,
  isPopularLoading,
  'library',         // icon
  '#8B5CF6',         // purple
)}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    safe:   { flex: 1, backgroundColor: c.background },
    scroll: { flex: 1 },

    // Greeting
    greetingWrap: {
      flexDirection:     'row',
      alignItems:        'center',
      justifyContent:    'space-between',
      paddingHorizontal: 20,
      paddingTop:        12,
      paddingBottom:     20,
    },
    greetingTextWrap: { flex: 1 },
    greeting: {
      fontSize:      24,
      fontWeight:    '800',
      color:         c.text,
      letterSpacing: -0.4,
    },
    greetingSubtitle: {
      fontSize:  14,
      color:     c.textSecondary,
      marginTop: 3,
    },

    // Search shortcut button
    searchShortcut: {
      width:           42,
      height:          42,
      borderRadius:    21,
      backgroundColor: c.primarySoft,
      alignItems:      'center',
      justifyContent:  'center',
      marginLeft:      12,
    },

    // Stats strip
    statsStrip: {
      flexDirection:     'row',
      alignItems:        'center',
      justifyContent:    'center',
      marginHorizontal:  20,
      marginBottom:      24,
      paddingVertical:   12,
      paddingHorizontal: 16,
      backgroundColor:   c.card,
      borderRadius:      14,
      borderWidth:       1,
      borderColor:       c.border,
      gap:               8,
    },
    statItem: {
      flexDirection: 'row',
      alignItems:    'center',
      gap:           5,
      flex:          1,
      justifyContent: 'center',
    },
    statText: {
      fontSize:   11,
      fontWeight: '600',
      color:      c.textSecondary,
    },
    statDivider: {
      width:           1,
      height:          20,
      backgroundColor: c.border,
    },

    // Sections
    section:        { marginBottom: 32 },
    horizontalList: { paddingHorizontal: 20, paddingVertical: 4 },
  });

export default HomeScreen;