import React, { memo } from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import { Book } from '@/store/useFavoritesStore';
import BookListItem from './BookListItem';

interface Props {
  books: Book[];
  onPress: (book: Book) => void;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
  ListFooterComponent?: React.ReactElement | null;
}

const BookList: React.FC<Props> = memo(({ 
  books, 
  onPress, 
  onEndReached, 
  onEndReachedThreshold = 0.5, 
  ListFooterComponent
}) => {
  return (
    <FlatList
      data={books}
      keyExtractor={(item, index) => `${item.key}-${index}`}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => (
        <BookListItem book={item} onPress={onPress} />
      )}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
  
      ListFooterComponent={ListFooterComponent || null}
    />
  );
});

const styles = StyleSheet.create({
  list: { padding: 20, paddingBottom: 40 },
  separator: { height: 14 },
});

export default BookList;