import React from 'react';
import {
  View, Text, StyleSheet, Switch,
  TouchableOpacity, Image, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore, useFavoritesStore, useReadingStore } from '@/store';

// ─── Reusable row components ──────────────────────────────────────────────────

interface SettingsRowProps {
  label:    string;
  subtitle?: string;
  right:    React.ReactNode;
  onPress?: () => void;
}

const SettingsRow: React.FC<SettingsRowProps> = ({ label, subtitle, right, onPress }) => {
  const { colors } = useTheme();
  const s = rowStyles(colors);

  return (
    <TouchableOpacity
      style={s.row}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={s.rowLeft}>
        <Text style={s.rowLabel}>{label}</Text>
        {subtitle ? <Text style={s.rowSubtitle}>{subtitle}</Text> : null}
      </View>
      {right}
    </TouchableOpacity>
  );
};

const rowStyles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    row: {
      flexDirection:   'row',
      alignItems:      'center',
      justifyContent:  'space-between',
      paddingVertical: 14,
      paddingHorizontal: 20,
      backgroundColor: c.card,
      borderBottomWidth: 0.5,
      borderBottomColor: c.border,
    },
    rowLeft:    { flex: 1, marginRight: 12 },
    rowLabel:   { fontSize: 15, color: c.text, fontWeight: '500' },
    rowSubtitle: { fontSize: 13, color: c.textSecondary, marginTop: 2 },
  });

// ─── Section header ───────────────────────────────────────────────────────────

const SettingsSection: React.FC<{ title: string }> = ({ title }) => {
  const { colors } = useTheme();
  return (
    <Text style={{
      fontSize: 12, fontWeight: '700', color: colors.textMuted,
      paddingHorizontal: 20, paddingTop: 28, paddingBottom: 8,
      letterSpacing: 0.8, textTransform: 'uppercase',
    }}>
      {title}
    </Text>
  );
};

// ─── Main Screen ──────────────────────────────────────────────────────────────

const SettingsScreen: React.FC = () => {
  const { colors, isDark, themeMode, setThemeMode } = useTheme();
  const { user, logout }      = useAuthStore();
  const favCount              = useFavoritesStore((s) => s.favorites.length);
  const readCount             = useReadingStore((s) => s.readingList.length);
  const clearFavorites        = useFavoritesStore((s) => s.clearFavorites);

  const s = styles(colors);

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.header}>
        <Text style={s.heading}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile card */}
        <View style={s.profileCard}>
          <Image
            source={{ uri: user?.image ?? 'https://i.pravatar.cc/80' }}
            style={s.avatar}
          />
          <View style={s.profileMeta}>
            <Text style={s.profileName}>
              {user?.firstName} {user?.lastName}
            </Text>
            <Text style={s.profileEmail}>{user?.email}</Text>
          </View>
        </View>

        {/* Stats row */}
        <View style={s.statsRow}>
          <View style={s.statCard}>
            <Text style={s.statNumber}>{favCount}</Text>
            <Text style={s.statLabel}>Favorites</Text>
          </View>
          <View style={[s.statCard, { borderLeftWidth: 0.5, borderLeftColor: colors.border }]}>
            <Text style={s.statNumber}>{readCount}</Text>
            <Text style={s.statLabel}>Reading List</Text>
          </View>
        </View>

        {/* Appearance */}
        <SettingsSection title="Appearance" />
        <View style={s.group}>
          <SettingsRow
            label="Dark Mode"
            subtitle={`Currently: ${themeMode === 'system' ? 'System default' : isDark ? 'Dark' : 'Light'}`}
            right={
              <Switch
                value={isDark}
                onValueChange={(val) => setThemeMode(val ? 'dark' : 'light')}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#fff"
              />
            }
          />
          <SettingsRow
            label="Use System Theme"
            subtitle="Follows your device setting"
            right={
              <Switch
                value={themeMode === 'system'}
                onValueChange={(val) => setThemeMode(val ? 'system' : isDark ? 'dark' : 'light')}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#fff"
              />
            }
          />
        </View>

        {/* Library */}
        <SettingsSection title="Library" />
        <View style={s.group}>
          <SettingsRow
            label="Clear Favorites"
            subtitle={`${favCount} saved book${favCount !== 1 ? 's' : ''}`}
            right={<Text style={{ fontSize: 13, color: colors.error, fontWeight: '600' }}>Clear</Text>}
            onPress={clearFavorites}
          />
        </View>

        {/* Account */}
        <SettingsSection title="Account" />
        <View style={s.group}>
          <SettingsRow
            label="Username"
            subtitle={`@${user?.username}`}
            right={<Text style={{ fontSize: 13, color: colors.textMuted }}>DummyJSON</Text>}
          />
        </View>

        {/* Sign out */}
        <TouchableOpacity style={s.logoutBtn} onPress={logout} activeOpacity={0.8}>
          <Text style={s.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={{ height: 48 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    safe:    { flex: 1, backgroundColor: c.background },
    header:  { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
    heading: { fontSize: 28, fontWeight: '800', color: c.text, letterSpacing: -0.5 },

    profileCard: {
      flexDirection: 'row', alignItems: 'center',
      backgroundColor: c.card, marginHorizontal: 20,
      borderRadius: 16, padding: 16, gap: 14,
      shadowColor: c.shadow, shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1, shadowRadius: 12, elevation: 4,
    },
    avatar:       { width: 56, height: 56, borderRadius: 28 },
    profileMeta:  { flex: 1 },
    profileName:  { fontSize: 17, fontWeight: '700', color: c.text },
    profileEmail: { fontSize: 13, color: c.textSecondary, marginTop: 2 },

    statsRow: {
      flexDirection: 'row', backgroundColor: c.card,
      marginHorizontal: 20, marginTop: 16,
      borderRadius: 14, overflow: 'hidden',
    },
    statCard:   { flex: 1, alignItems: 'center', paddingVertical: 16 },
    statNumber: { fontSize: 24, fontWeight: '800', color: c.primary },
    statLabel:  { fontSize: 12, color: c.textSecondary, marginTop: 2, fontWeight: '500' },

    group: {
      borderTopWidth: 0.5, borderBottomWidth: 0.5,
      borderColor: c.border,
    },

    logoutBtn: {
      marginHorizontal: 20, marginTop: 32,
      backgroundColor: '#FEF2F2', borderRadius: 14,
      paddingVertical: 15, alignItems: 'center',
      borderWidth: 1, borderColor: '#FECACA',
    },
    logoutText: { color: c.error, fontSize: 16, fontWeight: '700' },
  });

export default SettingsScreen;