import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { searchBooks } from '@/services/bookService';
import { Book } from '@/store/useFavoritesStore';
import { useBookStore } from '@/store/useBookStore';
import { AppNavigationProp } from '@/navigation/types';
import SearchBar from '@/components/SearchBar';
import BookCard from '@/components/BookCard';
import EmptyState from '@/components/EmptyState';
import SkeletonLoader from '@/components/SkeletonLoader';
import { useDebounce } from '@/hooks/useDebounce';

// ─── Component ────────────────────────────────────────────────────────────────

const SearchScreen: React.FC = () => {
  const { colors }       = useTheme();
  const navigation       = useNavigation<AppNavigationProp>();
  const setSelectedBook  = useBookStore((s) => s.setSelectedBook);

  const [query,       setQuery]       = useState('');
  const [results,     setResults]     = useState<Book[]>([]);
  const [isLoading,   setIsLoading]   = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Debounce prevents API hammering on every keystroke
  const debouncedSearch = useDebounce(async (q: string) => {
    if (!q.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }
    setIsLoading(true);
    setHasSearched(true);
    try {
      const books = await searchBooks(q);
      setResults(books);
    } catch {
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, 500);

  const handleChange = useCallback(
    (text: string) => {
      setQuery(text);
      debouncedSearch(text);
    },
    [debouncedSearch]
  );

  const handleClear = useCallback(() => {
    setQuery('');
    setResults([]);
    setHasSearched(false);
  }, []);

  // Store the full book before navigating so BookDetailScreen has cover_id
  const handlePress = useCallback(
    (book: Book) => {
      setSelectedBook(book);
      navigation.navigate('BookDetail', { bookKey: book.key, bookTitle: book.title });
    },
    [navigation, setSelectedBook]
  );

  const s = styles(colors);

  // ─── Loading skeletons ────────────────────────────────────────────────────────

  const renderSkeletons = () => (
    <View style={s.grid}>
      <View style={s.gridRow}>
        {[0, 1].map((i) => (
          <View key={i} style={s.gridItem}>
            <SkeletonLoader width="100%" height={210} borderRadius={12} />
            <SkeletonLoader width="80%" height={13} borderRadius={6} style={{ marginTop: 10 }} />
            <SkeletonLoader width="55%" height={11} borderRadius={6} style={{ marginTop: 6 }} />
          </View>
        ))}
      </View>
      <View style={s.gridRow}>
        {[0, 1].map((i) => (
          <View key={i} style={s.gridItem}>
            <SkeletonLoader width="100%" height={210} borderRadius={12} />
            <SkeletonLoader width="80%" height={13} borderRadius={6} style={{ marginTop: 10 }} />
            <SkeletonLoader width="55%" height={11} borderRadius={6} style={{ marginTop: 6 }} />
          </View>
        ))}
      </View>
    </View>
  );

  // ─── Content switcher ─────────────────────────────────────────────────────────

  const renderContent = () => {
    // Loading state — show skeletons
    if (isLoading) return renderSkeletons();

    // No results found
    if (hasSearched && results.length === 0) {
      return (
        <EmptyState
          icon={<Ionicons name="search-outline" size={60} color={colors.border} />}
          title={`No results for "${query}"`}
          message="Try different keywords, an author name, or a subject."
        />
      );
    }

    // Idle — show prompt
    if (!hasSearched) {
      return (
        <View style={s.idleWrap}>
          {/* Decorative hint cards */}
          <View style={s.hintCard}>
            <View style={[s.hintIconWrap, { backgroundColor: colors.primarySoft }]}>
              <Ionicons name="book-outline" size={22} color={colors.primary} />
            </View>
            <View style={s.hintText}>
              <Text style={s.hintTitle}>Search by title</Text>
              <Text style={s.hintSub}>e.g. "The Great Gatsby"</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </View>

          <View style={s.hintCard}>
            <View style={[s.hintIconWrap, { backgroundColor: '#FEF3C7' }]}>
              <Ionicons name="person-outline" size={22} color="#F59E0B" />
            </View>
            <View style={s.hintText}>
              <Text style={s.hintTitle}>Search by author</Text>
              <Text style={s.hintSub}>e.g. "Agatha Christie"</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </View>

          <View style={s.hintCard}>
            <View style={[s.hintIconWrap, { backgroundColor: '#F0FDF4' }]}>
              <Ionicons name="pricetag-outline" size={22} color="#10B981" />
            </View>
            <View style={s.hintText}>
              <Text style={s.hintTitle}>Search by subject</Text>
              <Text style={s.hintSub}>e.g. "Science Fiction"</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </View>

          <Text style={s.poweredBy}>
            Powered by Open Library · Millions of books
          </Text>
        </View>
      );
    }

    // Results grid
    return (
      <FlatList
        data={results}
        keyExtractor={(item) => item.key}
        numColumns={2}
        contentContainerStyle={s.grid}
        columnWrapperStyle={s.gridRow}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={s.resultHeader}>
            <Ionicons name="library-outline" size={15} color={colors.primary} />
            <Text style={s.resultCount}>
              {results.length} result{results.length !== 1 ? 's' : ''} for
              <Text style={s.resultQuery}> "{query}"</Text>
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={s.gridItem}>
            <BookCard book={item} onPress={handlePress} />
          </View>
        )}
      />
    );
  };

  // ─────────────────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={s.safe} edges={['top']}>

      {/* Header */}
      <View style={s.header}>
        <View style={s.headerLeft}>
          <Ionicons name="search" size={26} color={colors.primary} />
          <View>
            <Text style={s.heading}>Search</Text>
            <Text style={s.headingSub}>Open Library catalogue</Text>
          </View>
        </View>
      </View>

      {/* Search bar */}
      <SearchBar
        value={query}
        onChangeText={handleChange}
        onClear={handleClear}
        placeholder="Title, author, subject…"
      />

      {/* Dynamic content */}
      {renderContent()}

    </SafeAreaView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: c.background },

    // Header
    header: {
      flexDirection:     'row',
      alignItems:        'center',
      justifyContent:    'space-between',
      paddingHorizontal: 20,
      paddingTop:        12,
      paddingBottom:     8,
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems:    'center',
      gap:           10,
    },
    heading: {
      fontSize:      26,
      fontWeight:    '800',
      color:         c.text,
      letterSpacing: -0.5,
    },
    headingSub: {
      fontSize:  12,
      color:     c.textSecondary,
      marginTop: 1,
    },

    // Idle hint cards
    idleWrap: {
      flex:              1,
      paddingHorizontal: 20,
      paddingTop:        12,
      gap:               10,
    },
    hintCard: {
      flexDirection:   'row',
      alignItems:      'center',
      gap:             12,
      backgroundColor: c.card,
      borderRadius:    14,
      padding:         14,
      borderWidth:     1,
      borderColor:     c.border,
      shadowColor:     '#000',
      shadowOffset:    { width: 0, height: 1 },
      shadowOpacity:   0.05,
      shadowRadius:    4,
      elevation:       1,
    },
    hintIconWrap: {
      width:          44,
      height:         44,
      borderRadius:   12,
      alignItems:     'center',
      justifyContent: 'center',
    },
    hintText: { flex: 1 },
    hintTitle: {
      fontSize:   14,
      fontWeight: '700',
      color:      c.text,
    },
    hintSub: {
      fontSize:  12,
      color:     c.textSecondary,
      marginTop: 2,
    },
    poweredBy: {
      textAlign:  'center',
      fontSize:   12,
      color:      c.textMuted,
      marginTop:  8,
    },

    // Results
    resultHeader: {
      flexDirection: 'row',
      alignItems:    'center',
      gap:           6,
      marginBottom:  14,
    },
    resultCount: {
      fontSize: 13,
      color:    c.textSecondary,
    },
    resultQuery: {
      fontWeight: '700',
      color:      c.text,
    },

    // Grid
    grid:    { paddingHorizontal: 20, paddingBottom: 32, paddingTop: 4 },
    gridRow: { justifyContent: 'space-between' },
    gridItem: { width: '48.5%', marginBottom: 20 },
  });

export default SearchScreen;