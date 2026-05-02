import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/hooks/useTheme';
import { fetchBooksByPage } from '@/services/bookService';
import BookList from '@/components/BookList';
import { AppNavigationProp } from '@/navigation/types';
import { Book } from '@/store/useFavoritesStore';

const LibraryScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<AppNavigationProp>();
  
  const [books, setBooks] = useState<Book[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isListEnd, setIsListEnd] = useState(false);

  const handlePress = useCallback((book: Book) => {
    navigation.navigate('BookDetail', { bookKey: book.key, bookTitle: book.title });
  }, [navigation]);

  const loadBooks = async (pageNum: number) => {
    if (isLoading || isListEnd) return;
    
    setIsLoading(true);
    try {
      const newBooks = await fetchBooksByPage(pageNum);
      if (newBooks.length > 0) {
        setBooks((prev) => [...prev, ...newBooks]);
        setPage(pageNum);
      } else {
        setIsListEnd(true);
      }
    } catch (error) {
      console.error("Error loading books:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { 
    loadBooks(1); 
  }, []);

  const handleLoadMore = () => {
    if (!isLoading && !isListEnd) {
      loadBooks(page + 1);
    }
  };

 const footerElement = isLoading 
  ? <ActivityIndicator style={{ padding: 20 }} color={colors.primary} /> 
  : <View />;

  const s = styles(colors);

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.header}>
        <Text style={s.title}>My Library</Text>
      </View>
      
      {books.length === 0 && isLoading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <BookList 
          books={books} 
          onPress={handlePress} 
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={footerElement}
        />
      )}
    </SafeAreaView>
  );
};

const styles = (c: ReturnType<typeof useTheme>['colors']) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: c.background },
  header: { padding: 20 },
  title: { fontSize: 28, fontWeight: '800', color: c.text },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

export default LibraryScreen;