import React, { useRef } from 'react';
import {
  View, TextInput, TouchableOpacity, Text, StyleSheet,
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface Props {
  value:          string;
  onChangeText:   (text: string) => void;
  onClear:        () => void;
  placeholder?:   string;
  autoFocus?:     boolean;
}

const SearchBar: React.FC<Props> = ({
  value, onChangeText, onClear,
  placeholder = 'Search…', autoFocus = false,
}) => {
  const { colors } = useTheme();
  const inputRef   = useRef<TextInput>(null);
  const s          = styles(colors);

  return (
    <View style={s.wrapper}>
      <Text style={s.icon}>🔍</Text>
      <TextInput
        ref={inputRef}
        style={s.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        autoFocus={autoFocus}
        clearButtonMode="never"   // We render our own clear button
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={onClear} style={s.clearBtn} hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}>
          <Text style={s.clearText}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    wrapper: {
      flexDirection: 'row', alignItems: 'center',
      backgroundColor: c.card, borderRadius: 14,
      paddingHorizontal: 14, marginHorizontal: 20, marginBottom: 16,
      borderWidth: 1, borderColor: c.border, height: 48,
    },
    icon:     { fontSize: 16, marginRight: 8 },
    input:    { flex: 1, fontSize: 15, color: c.text },
    clearBtn: { padding: 4 },
    clearText: { fontSize: 14, color: c.textMuted, fontWeight: '700' },
  });

export default SearchBar;