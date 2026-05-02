import React from 'react';
import {
  TouchableOpacity, Text, StyleSheet,
  ActivityIndicator, ViewStyle,
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface Props {
  label:     string;
  onPress:   () => void;
  variant?:  'primary' | 'secondary' | 'ghost';
  isLoading?: boolean;
  disabled?:  boolean;
  style?:    ViewStyle;
}

const CustomButton: React.FC<Props> = ({
  label, onPress, variant = 'primary',
  isLoading, disabled, style,
}) => {
  const { colors } = useTheme();
  const s = styles(colors);

  return (
    <TouchableOpacity
      style={[s.base, s[variant], disabled && s.disabled, style]}
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={0.82}
    >
      {isLoading
        ? <ActivityIndicator color={variant === 'primary' ? '#fff' : colors.primary} />
        : <Text style={[s.label, s[`${variant}Label` as keyof typeof s]]}>{label}</Text>
      }
    </TouchableOpacity>
  );
};

const styles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    base:      { borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
    primary:   { backgroundColor: c.primary },
    secondary: { backgroundColor: c.surface, borderWidth: 1.5, borderColor: c.border },
    ghost:     { backgroundColor: 'transparent' },
    disabled:  { opacity: 0.55 },
    label:          { fontSize: 15, fontWeight: '700' },
    primaryLabel:   { color: '#fff' },
    secondaryLabel: { color: c.text },
    ghostLabel:     { color: c.primary },
  });

export default CustomButton;