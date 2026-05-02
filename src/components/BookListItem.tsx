import React, { memo } from 'react';
import { TouchableOpacity, Image, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Book } from '@/store/useFavoritesStore';
import { useFavoritesStore } from '@/store';
import { getCoverUrl } from '@/services/bookService';

interface Props {
  book: Book;
  onPress: (book: Book) => void;
}

const BookListItem: React.FC<Props> = memo(({ book, onPress }) => {
  const { colors } = useTheme();
  const isFavorite = useFavoritesStore((s) => s.isFavorite(book.key));
  const addFavorite = useFavoritesStore((s) => s.addFavorite);
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite);

  const s = styles(colors);

  return (
    <TouchableOpacity
      style={s.container}
      onPress={() => onPress(book)}
      activeOpacity={0.8}
    >
      {/* Cover Image */}
      <View style={s.coverWrap}>
        <Image
          source={{ uri: getCoverUrl(book.cover_id, 'M') }}
          style={s.cover}
          resizeMode="cover"
        />
      </View>

      {/* Info Section */}
      <View style={s.meta}>
        <Text style={s.title} numberOfLines={2}>{book.title}</Text>
        
        <View style={s.authorRow}>
          <Ionicons name="person-outline" size={12} color={colors.textMuted} />
          <Text style={s.author} numberOfLines={1}>{book.author}</Text>
        </View>

        {book.first_publish_year && (
          <View style={s.yearRow}>
            <Ionicons name="calendar-outline" size={12} color={colors.textMuted} />
            <Text style={s.year}>{book.first_publish_year}</Text>
          </View>
        )}
      </View>

      {/* Favorite Button */}
      <TouchableOpacity
        style={[s.heartBtn, isFavorite && s.heartBtnActive]}
        onPress={() => isFavorite ? removeFavorite(book.key) : addFavorite(book)}
        activeOpacity={0.7}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={18}
          color={isFavorite ? '#EF4444' : colors.textSecondary}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
});

const styles = (c: ReturnType<typeof useTheme>['colors']) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: c.card,
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: c.border,
  },
  coverWrap: {
    width: 70,
    height: 95,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: c.skeleton,
  },
  cover: { width: '100%', height: '100%' },
  meta: {
    flex: 1,
    marginLeft: 16,
    gap: 4,
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: c.text,
  },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  author: { fontSize: 12, color: c.textSecondary },
  yearRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  year: { fontSize: 12, color: c.textMuted },
  heartBtn: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: c.background,
  },
  heartBtnActive: {
    backgroundColor: '#FEF2F2',
  },
});

export default BookListItem;