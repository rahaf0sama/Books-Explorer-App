import React, { useMemo } from 'react';
import {
  View, Text, SectionList, StyleSheet,
  TouchableOpacity, Image, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useReadingStore } from '@/store';
import { ReadingStatus, ReadingEntry } from '@/store/useReadingStore';
import { AppNavigationProp } from '@/navigation/types';
import { getCoverUrl } from '@/services/bookService';
import EmptyState from '@/components/EmptyState';

// ─── Status config ────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<ReadingStatus, {
  label:     string;
  icon:      React.ComponentProps<typeof Ionicons>['name'];
  color:     string;
  nextLabel: string;
}> = {
  'want-to-read': {
    label:     'Want to Read',
    icon:      'bookmark',
    color:     '#8B5CF6',
    nextLabel: 'Mark as Reading',
  },
  'reading': {
    label:     'Currently Reading',
    icon:      'book',
    color:     '#3B82F6',
    nextLabel: 'Mark as Finished',
  },
  'finished': {
    label:     'Finished',
    icon:      'checkmark-circle',
    color:     '#10B981',
    nextLabel: 'Move to Want to Read',
  },
};

const STATUS_ORDER: ReadingStatus[] = ['reading', 'want-to-read', 'finished'];

const NEXT_STATUS: Record<ReadingStatus, ReadingStatus> = {
  'want-to-read': 'reading',
  'reading':      'finished',
  'finished':     'want-to-read',
};

// ─── Component ────────────────────────────────────────────────────────────────

const ReadingListScreen: React.FC = () => {
  const { colors }     = useTheme();
  const navigation     = useNavigation<AppNavigationProp>();
  const readingList    = useReadingStore((s) => s.readingList);
  const updateStatus   = useReadingStore((s) => s.updateStatus);
  const removeFromList = useReadingStore((s) => s.removeFromList);

  // Group entries by status for SectionList
  const sections = useMemo(() => {
    return STATUS_ORDER
      .map((status) => ({
        title: status,
        data:  readingList.filter((b) => b.status === status),
      }))
      .filter((section) => section.data.length > 0);
  }, [readingList]);

  const handleRemove = (item: ReadingEntry) => {
    Alert.alert(
      'Remove Book',
      `Remove "${item.title}" from your reading list?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => removeFromList(item.key) },
      ]
    );
  };

  const s = styles(colors);

  // ── Empty State ──────────────────────────────────────────────────────────────

  if (readingList.length === 0) {
    return (
      <SafeAreaView style={s.safe} edges={['top']}>
        <View style={s.header}>
          <View style={s.headerLeft}>
            <Ionicons name="book" size={26} color={colors.primary} />
            <Text style={s.heading}>Reading List</Text>
          </View>
        </View>
        <EmptyState
          icon={<Ionicons name="book-outline" size={64} color={colors.border} />}
          title="Your list is empty"
          message="Open any book and tap 'Add to Reading List' to track your reading progress."
        />
      </SafeAreaView>
    );
  }

  // ── Row renderer ─────────────────────────────────────────────────────────────

  const renderItem = ({ item }: { item: ReadingEntry }) => {
    const config = STATUS_CONFIG[item.status];
    return (
      <TouchableOpacity
        style={s.card}
        onPress={() =>
          navigation.navigate('BookDetail', { bookKey: item.key, bookTitle: item.title })
        }
        activeOpacity={0.8}
      >
        {/* Cover */}
        <Image
          source={{ uri: getCoverUrl(item.cover_id, 'S') }}
          style={s.cover}
          resizeMode="cover"
        />

        {/* Meta */}
        <View style={s.meta}>
          <Text style={s.title} numberOfLines={2}>{item.title}</Text>

          <View style={s.authorRow}>
            <Ionicons name="person-outline" size={12} color={colors.textMuted} />
            <Text style={s.author} numberOfLines={1}>{item.author}</Text>
          </View>

          {/* Status pill */}
          <View style={[s.statusPill, { backgroundColor: config.color + '18' }]}>
            <Ionicons name={config.icon} size={11} color={config.color} />
            <Text style={[s.statusPillText, { color: config.color }]}>
              {config.label}
            </Text>
          </View>
        </View>

        {/* Action buttons */}
        <View style={s.actions}>
          {/* Cycle status */}
          <TouchableOpacity
            style={[s.actionBtn, { backgroundColor: config.color + '18' }]}
            onPress={() => updateStatus(item.key, NEXT_STATUS[item.status])}
            hitSlop={{ top: 6, right: 6, bottom: 6, left: 6 }}
          >
            <Ionicons name="arrow-forward-circle-outline" size={20} color={config.color} />
          </TouchableOpacity>

          {/* Remove */}
          <TouchableOpacity
            style={[s.actionBtn, { backgroundColor: colors.error + '14' }]}
            onPress={() => handleRemove(item)}
            hitSlop={{ top: 6, right: 6, bottom: 6, left: 6 }}
          >
            <Ionicons name="trash-outline" size={18} color={colors.error} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  // ── Section header renderer ──────────────────────────────────────────────────

  const renderSectionHeader = ({ section }: { section: { title: ReadingStatus } }) => {
    const config = STATUS_CONFIG[section.title];
    const count  = readingList.filter((b) => b.status === section.title).length;

    return (
      <View style={s.sectionHeader}>
        <View style={[s.sectionIconWrap, { backgroundColor: config.color + '18' }]}>
          <Ionicons name={config.icon} size={15} color={config.color} />
        </View>
        <Text style={[s.sectionTitle, { color: config.color }]}>{config.label}</Text>
        <View style={[s.sectionBadge, { backgroundColor: config.color + '18' }]}>
          <Text style={[s.sectionBadgeText, { color: config.color }]}>{count}</Text>
        </View>
      </View>
    );
  };

  // ────────────────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={s.safe} edges={['top']}>

      {/* Header */}
      <View style={s.header}>
        <View style={s.headerLeft}>
          <Ionicons name="book" size={24} color={colors.primary} />
          <View>
            <Text style={s.heading}>Reading List</Text>
            <Text style={s.count}>
              {readingList.length} book{readingList.length !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>

        {/* Progress summary pills */}
        <View style={s.progressRow}>
          {STATUS_ORDER.map((status) => {
            const cnt = readingList.filter((b) => b.status === status).length;
            if (cnt === 0) return null;
            const cfg = STATUS_CONFIG[status];
            return (
              <View key={status} style={[s.progressPill, { backgroundColor: cfg.color + '18' }]}>
                <Ionicons name={cfg.icon} size={11} color={cfg.color} />
                <Text style={[s.progressPillText, { color: cfg.color }]}>{cnt}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.key}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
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
      paddingBottom:     16,
      borderBottomWidth: 0.5,
      borderBottomColor: c.border,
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
    count: {
      fontSize:  13,
      color:     c.textSecondary,
      marginTop: 1,
    },

    // Progress pills in header
    progressRow: {
      flexDirection: 'row',
      gap:           6,
    },
    progressPill: {
      flexDirection:    'row',
      alignItems:       'center',
      gap:              4,
      paddingVertical:  4,
      paddingHorizontal: 8,
      borderRadius:     20,
    },
    progressPillText: {
      fontSize:   12,
      fontWeight: '700',
    },

    // List
    list: {
      paddingHorizontal: 20,
      paddingTop:        8,
      paddingBottom:     40,
    },

    // Section header
    sectionHeader: {
      flexDirection: 'row',
      alignItems:    'center',
      gap:           8,
      paddingTop:    16,
      paddingBottom: 10,
    },
    sectionIconWrap: {
      width:          28,
      height:         28,
      borderRadius:   8,
      alignItems:     'center',
      justifyContent: 'center',
    },
    sectionTitle: {
      fontSize:   15,
      fontWeight: '700',
      flex:       1,
    },
    sectionBadge: {
      paddingHorizontal: 8,
      paddingVertical:   2,
      borderRadius:      10,
    },
    sectionBadgeText: {
      fontSize:   12,
      fontWeight: '700',
    },

    // Book card
    card: {
      flexDirection:   'row',
      alignItems:      'center',
      backgroundColor: c.card,
      borderRadius:    14,
      padding:         12,
      shadowColor:     '#000',
      shadowOffset:    { width: 0, height: 2 },
      shadowOpacity:   0.07,
      shadowRadius:    8,
      elevation:       2,
    },
    cover: {
      width:           60,
      height:          86,
      borderRadius:    8,
      backgroundColor: c.skeleton,
    },
    meta: {
      flex:       1,
      marginLeft: 12,
      gap:        5,
    },
    title: {
      fontSize:   14,
      fontWeight: '700',
      color:      c.text,
      lineHeight: 20,
    },
    authorRow: {
      flexDirection: 'row',
      alignItems:    'center',
      gap:           4,
    },
    author: {
      fontSize: 12,
      color:    c.textSecondary,
      flex:     1,
    },
    statusPill: {
      flexDirection:    'row',
      alignItems:       'center',
      gap:              4,
      alignSelf:        'flex-start',
      borderRadius:     20,
      paddingVertical:  3,
      paddingHorizontal: 8,
      marginTop:        2,
    },
    statusPillText: {
      fontSize:   11,
      fontWeight: '700',
    },

    // Action buttons
    actions: {
      gap:        8,
      marginLeft: 8,
      alignItems: 'center',
    },
    actionBtn: {
      width:          36,
      height:         36,
      borderRadius:   10,
      alignItems:     'center',
      justifyContent: 'center',
    },
  });

export default ReadingListScreen;