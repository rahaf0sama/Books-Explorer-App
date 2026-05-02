import React, { memo } from 'react';
import {
  TouchableOpacity, Image, Text, View, StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Book } from '@/store/useFavoritesStore';
import { useFavoritesStore } from '@/store';
import { getCoverUrl } from '@/services/bookService';

interface Props {
  book:     Book;
  onPress:  (book: Book) => void;
  variant?: 'default' | 'wide';
}

const BookCard: React.FC<Props> = memo(({ book, onPress, variant = 'default' }) => {
  const { colors }     = useTheme();
  const isFavorite     = useFavoritesStore((s) => s.isFavorite(book.key));
  const addFavorite    = useFavoritesStore((s) => s.addFavorite);
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite);

  const s      = styles(colors);
  const isWide = variant === 'wide';

  return (
    <TouchableOpacity
      style={[s.card, isWide && s.cardWide]}
      onPress={() => onPress(book)}
      activeOpacity={0.88}
    >
      {/* ── Cover ── */}
      <View style={[s.coverWrap, isWide && s.coverWrapWide]}>
        <Image
          source={{ uri: getCoverUrl(book.cover_id, 'M') }}
          style={s.cover}
          resizeMode="cover"
        />

        {/* Gradient overlay at bottom for readability */}
        <View style={s.gradientOverlay} />

        {/* Favorite button */}
        <TouchableOpacity
          style={[s.heartBtn, isFavorite && s.heartBtnActive]}
          onPress={() => isFavorite ? removeFavorite(book.key) : addFavorite(book)}
          hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={16}
            color={isFavorite ? '#EF4444' : colors.textSecondary}
          />
        </TouchableOpacity>
      </View>

      {/* ── Meta ── */}
      <View style={[s.meta, isWide && s.metaWide]}>
        <Text style={s.title} numberOfLines={2}>{book.title}</Text>

        <View style={s.authorRow}>
          <Ionicons name="person-outline" size={11} color={colors.textMuted} />
          <Text style={s.author} numberOfLines={1}>{book.author}</Text>
        </View>

        {book.first_publish_year ? (
          <View style={s.yearRow}>
            <Ionicons name="calendar-outline" size={11} color={colors.textMuted} />
            <Text style={s.year}>{book.first_publish_year}</Text>
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
});

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    // ── Card ──
    card: {
      width:        148,
      marginRight:  14,
      borderRadius: 14,
    },
    cardWide: {
      width:         '100%',
      flexDirection: 'row',
      marginRight:   0,
      marginBottom:  14,
      backgroundColor: c.card,
      borderRadius:  14,
      padding:       10,
      shadowColor:   c.shadow,
      shadowOffset:  { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius:  8,
      elevation:     3,
    },

    // ── Cover ──
    coverWrap: {
      width:           148,
      height:          210,
      borderRadius:    12,
      overflow:        'hidden',
      backgroundColor: c.skeleton,
      shadowColor:     '#000',
      shadowOffset:    { width: 0, height: 6 },
      shadowOpacity:   0.18,
      shadowRadius:    12,
      elevation:       5,
    },
    coverWrapWide: {
      width:        88,
      height:       124,
      borderRadius: 10,
      flexShrink:   0,
    },
    cover: { width: '100%', height: '100%' },

    // subtle dark overlay at bottom of cover
    gradientOverlay: {
      position:        'absolute',
      bottom:          0,
      left:            0,
      right:           0,
      height:          48,
      backgroundColor: 'rgba(0,0,0,0.22)',
    },

    // ── Heart button ──
    heartBtn: {
      position:        'absolute',
      top:             8,
      right:           8,
      backgroundColor: 'rgba(255,255,255,0.92)',
      borderRadius:    20,
      padding:         6,
      shadowColor:     '#000',
      shadowOffset:    { width: 0, height: 1 },
      shadowOpacity:   0.12,
      shadowRadius:    4,
      elevation:       2,
    },
    heartBtnActive: {
      backgroundColor: '#FEF2F2',
    },

    // ── Meta ──
    meta: {
      marginTop: 10,
      gap:       4,
    },
    metaWide: {
      flex:       1,
      marginTop:  0,
      marginLeft: 12,
      gap:        6,
      justifyContent: 'center',
    },
    title: {
      fontSize:      13,
      fontWeight:    '700',
      color:         c.text,
      lineHeight:    18,
      letterSpacing: -0.1,
    },

    authorRow: {
      flexDirection: 'row',
      alignItems:    'center',
      gap:           4,
    },
    author: {
      fontSize: 11,
      color:    c.textSecondary,
      flex:     1,
    },

    yearRow: {
      flexDirection: 'row',
      alignItems:    'center',
      gap:           4,
    },
    year: {
      fontSize: 11,
      color:    c.textMuted,
    },
  });

export default BookCard;