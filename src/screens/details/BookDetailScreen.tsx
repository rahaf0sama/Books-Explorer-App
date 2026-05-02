import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, ScrollView, StyleSheet,
  TouchableOpacity, ActivityIndicator,Share,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppStackParamList } from '@/navigation/types';
import { useTheme } from '@/hooks/useTheme';
import { useFavoritesStore, useReadingStore } from '@/store';
import { useBookStore } from '@/store/useBookStore';
import { fetchBookDetail, getCoverUrl } from '@/services/bookService';
import SkeletonLoader from '@/components/SkeletonLoader';
import { Book } from '@/store/useFavoritesStore';
import { ReadingStatus } from '@/store/useReadingStore';

type Props = NativeStackScreenProps<AppStackParamList, 'BookDetail'>;

const { width } = Dimensions.get('window');

// ─── Status config ────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<ReadingStatus, {
  label: string;
  icon:  React.ComponentProps<typeof Ionicons>['name'];
  color: string;
  next:  string;
}> = {
  'want-to-read': {
    label: 'Want to Read',
    icon:  'bookmark',
    color: '#8B5CF6',
    next:  'Tap to mark as Reading',
  },
  'reading': {
    label: 'Currently Reading',
    icon:  'book',
    color: '#3B82F6',
    next:  'Tap to mark as Finished',
  },
  'finished': {
    label: 'Finished',
    icon:  'checkmark-circle',
    color: '#10B981',
    next:  'Tap to remove',
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

const BookDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { bookKey, bookTitle } = route.params;
  const { colors, isDark }     = useTheme();

  // ── Source book — check all stores ──
  const favoriteBook = useFavoritesStore((s) => s.favorites.find((b) => b.key === bookKey));
  const readingEntry = useReadingStore((s) => s.readingList.find((b) => b.key === bookKey));
  const selectedBook = useBookStore((s) => s.selectedBook);
  const sourceBook   = favoriteBook ?? readingEntry ?? selectedBook ?? null;
  const book: Partial<Book> = sourceBook ?? { key: bookKey, title: bookTitle };

  // ── State ──
  const [description, setDescription] = useState<string | null>(null);
  const [isLoading,   setIsLoading]   = useState(true);

  // ── Store actions ──
  const isFavorite     = useFavoritesStore((s) => s.isFavorite(bookKey));
  const addFavorite    = useFavoritesStore((s) => s.addFavorite);
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite);

  const isInList     = useReadingStore((s) => s.isInList(bookKey));
  const addToList    = useReadingStore((s) => s.addToList);
  const getStatus    = useReadingStore((s) => s.getStatus);
  const updateStatus = useReadingStore((s) => s.updateStatus);

  const readingStatus = getStatus(bookKey);
  const statusCfg     = readingStatus ? STATUS_CONFIG[readingStatus] : null;

  // ── Fetch description ──
  useEffect(() => {
    navigation.setOptions({ headerTitle: '', headerBackTitle: 'Back' });
    fetchBookDetail(bookKey)
      .then(({ description }) => setDescription(description))
      .catch(() => setDescription('No description available for this book.'))
      .finally(() => setIsLoading(false));
  }, [bookKey]);

  // ── Handlers ──
  const handleShare = async () => {
    await Share.share({
      message: `📚 Check out "${bookTitle}" on Open Library:\nhttps://openlibrary.org${bookKey}`,
    });
  };

  const handleReadingToggle = () => {
    if (isInList) {
      const current = getStatus(bookKey);
      if (current === 'want-to-read') updateStatus(bookKey, 'reading');
      else if (current === 'reading')  updateStatus(bookKey, 'finished');
      else useReadingStore.getState().removeFromList(bookKey);
    } else if (sourceBook) {
      addToList(sourceBook as Book, 'want-to-read');
    }
  };

  const s = styles(colors);

  // ─────────────────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={s.safe} edges={['bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.content}
      >

        {/* ══ HERO SECTION ══════════════════════════════════════════════════ */}
        <View style={s.hero}>

          {/* Cover */}
          <View style={s.coverWrap}>
            <Image
              source={{ uri: getCoverUrl(book.cover_id, 'L') }}
              style={s.cover}
              resizeMode="cover"
            />
          </View>

          {/* Title + Author below cover */}
          <Text style={s.bookTitle} numberOfLines={3}>{book.title}</Text>

          <View style={s.authorRow}>
            <Ionicons name="person-circle-outline" size={16} color={colors.primary} />
            <Text style={s.authorText} numberOfLines={1}>
              {book.author ?? 'Unknown Author'}
            </Text>
          </View>

          {book.first_publish_year ? (
            <View style={s.authorRow}>
              <Ionicons name="calendar-outline" size={15} color={colors.textMuted} />
              <Text style={s.yearText}>First published {book.first_publish_year}</Text>
            </View>
          ) : null}

          {/* ── Action pills row ── */}
          <View style={s.pillsRow}>

            {/* Favorite */}
            <TouchableOpacity
              style={[s.pill, isFavorite && s.pillFavActive]}
              onPress={() =>
                isFavorite
                  ? removeFavorite(bookKey)
                  : sourceBook && addFavorite(sourceBook as Book)
              }
              activeOpacity={0.8}
            >
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={17}
                color={isFavorite ? '#EF4444' : colors.textSecondary}
              />
              <Text style={[s.pillText, isFavorite && { color: '#EF4444' }]}>
                {isFavorite ? 'Saved' : 'Favorite'}
              </Text>
            </TouchableOpacity>

            {/* Share */}
            <TouchableOpacity style={s.pill} onPress={handleShare} activeOpacity={0.8}>
              <Ionicons name="share-social-outline" size={17} color={colors.textSecondary} />
              <Text style={s.pillText}>Share</Text>
            </TouchableOpacity>

          </View>
        </View>

        {/* ══ READING LIST CARD ══════════════════════════════════════════════ */}
        <TouchableOpacity
          style={[s.readingCard, statusCfg && { borderColor: statusCfg.color + '55' }]}
          onPress={handleReadingToggle}
          activeOpacity={0.85}
        >
          <View style={[
            s.readingIconWrap,
            { backgroundColor: statusCfg ? statusCfg.color + '22' : colors.primary + '22' }
          ]}>
            <Ionicons
              name={statusCfg ? statusCfg.icon : 'add-circle-outline'}
              size={22}
              color={statusCfg ? statusCfg.color : colors.primary}
            />
          </View>

          <View style={s.readingCardMeta}>
            <Text style={[s.readingCardTitle, { color: statusCfg ? statusCfg.color : colors.primary }]}>
              {statusCfg ? statusCfg.label : 'Add to Reading List'}
            </Text>
            <Text style={s.readingCardSub}>
              {statusCfg ? statusCfg.next : 'Track your reading progress'}
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
        </TouchableOpacity>

        {/* ══ SUBJECTS ══════════════════════════════════════════════════════ */}
        {book.subjects && book.subjects.length > 0 && (
          <View style={s.section}>
            <View style={s.sectionHeader}>
              <Ionicons name="pricetags-outline" size={16} color={colors.primary} />
              <Text style={s.sectionTitle}>Subjects</Text>
            </View>
            <View style={s.tagsWrap}>
              {book.subjects.map((tag) => (
                <View key={tag} style={s.tag}>
                  <Text style={s.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* ══ DESCRIPTION ═══════════════════════════════════════════════════ */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Ionicons name="document-text-outline" size={16} color={colors.primary} />
            <Text style={s.sectionTitle}>About this book</Text>
          </View>

          {isLoading ? (
            <View style={{ gap: 10 }}>
              <SkeletonLoader width="100%" height={14} borderRadius={6} />
              <SkeletonLoader width="96%"  height={14} borderRadius={6} />
              <SkeletonLoader width="90%"  height={14} borderRadius={6} />
              <SkeletonLoader width="75%"  height={14} borderRadius={6} />
            </View>
          ) : (
            <Text style={s.description}>{description}</Text>
          )}
        </View>

        <View style={{ height: 48 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    safe:    { flex: 1, backgroundColor: c.background },
    content: { paddingBottom: 20 },

    // ── Hero ──
    hero: {
      alignItems:      'center',
      paddingTop:      24,
      paddingBottom:   28,
      paddingHorizontal: 24,
      backgroundColor:  c.card,
      borderBottomLeftRadius:  28,
      borderBottomRightRadius: 28,
      marginBottom:    20,
      shadowColor:     '#000',
      shadowOffset:    { width: 0, height: 4 },
      shadowOpacity:   0.08,
      shadowRadius:    16,
      elevation:       4,
    },
    coverWrap: {
      shadowColor:   '#000',
      shadowOffset:  { width: 0, height: 12 },
      shadowOpacity: 0.3,
      shadowRadius:  20,
      elevation:     12,
      marginBottom:  20,
      borderRadius:  16,
    },
    cover: {
      width:           width * 0.42,
      height:          width * 0.62,
      borderRadius:    16,
      backgroundColor: c.skeleton,
    },

    bookTitle: {
      fontSize:      22,
      fontWeight:    '800',
      color:         c.text,
      textAlign:     'center',
      letterSpacing: -0.4,
      lineHeight:    30,
      marginBottom:  10,
      paddingHorizontal: 8,
    },
    authorRow: {
      flexDirection: 'row',
      alignItems:    'center',
      gap:           6,
      marginBottom:  4,
    },
    authorText: {
      fontSize:   14,
      color:      c.textSecondary,
      fontWeight: '600',
    },
    yearText: {
      fontSize: 13,
      color:    c.textMuted,
    },

    // ── Pills ──
    pillsRow: {
      flexDirection: 'row',
      gap:           10,
      marginTop:     16,
    },
    pill: {
      flexDirection:    'row',
      alignItems:       'center',
      gap:              6,
      paddingVertical:  10,
      paddingHorizontal: 18,
      borderRadius:     50,
      backgroundColor:  c.surface,
      borderWidth:      1,
      borderColor:      c.border,
    },
    pillFavActive: {
      backgroundColor: '#FEF2F2',
      borderColor:     '#FECACA',
    },
    pillText: {
      fontSize:   13,
      fontWeight: '600',
      color:      c.textSecondary,
    },

    // ── Reading Card ──
    readingCard: {
      flexDirection:    'row',
      alignItems:       'center',
      marginHorizontal: 20,
      marginBottom:     20,
      padding:          16,
      backgroundColor:  c.card,
      borderRadius:     16,
      borderWidth:      1.5,
      borderColor:      c.border,
      gap:              12,
      shadowColor:      '#000',
      shadowOffset:     { width: 0, height: 2 },
      shadowOpacity:    0.06,
      shadowRadius:     8,
      elevation:        2,
    },
    readingIconWrap: {
      width:          44,
      height:         44,
      borderRadius:   12,
      alignItems:     'center',
      justifyContent: 'center',
    },
    readingCardMeta: { flex: 1 },
    readingCardTitle: {
      fontSize:   15,
      fontWeight: '700',
      marginBottom: 2,
    },
    readingCardSub: {
      fontSize: 12,
      color:    c.textMuted,
    },

    // ── Sections ──
    section: {
      marginHorizontal: 20,
      marginBottom:     24,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems:    'center',
      gap:           7,
      marginBottom:  14,
    },
    sectionTitle: {
      fontSize:   16,
      fontWeight: '700',
      color:      c.text,
    },

    // ── Tags ──
    tagsWrap: {
      flexDirection: 'row',
      flexWrap:      'wrap',
      gap:           8,
    },
    tag: {
      backgroundColor:  c.primarySoft,
      borderRadius:     20,
      paddingVertical:  5,
      paddingHorizontal: 14,
    },
    tagText: {
      fontSize:   12,
      color:      c.primary,
      fontWeight: '600',
    },

    // ── Description ──
    description: {
      fontSize:   15,
      color:      c.textSecondary,
      lineHeight: 26,
    },
  });

export default BookDetailScreen;