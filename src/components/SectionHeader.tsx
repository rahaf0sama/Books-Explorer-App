import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Props {
  title:     string;
  subtitle?: string;
  icon?:     React.ComponentProps<typeof Ionicons>['name'];
  iconColor?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

const SectionHeader: React.FC<Props> = ({ title, subtitle, icon, iconColor }) => {
  const { colors } = useTheme();
  const s = styles(colors);

  return (
    <View style={s.row}>
      {icon && (
        <View style={[s.iconWrap, { backgroundColor: (iconColor ?? colors.primary) + '18' }]}>
          <Ionicons
            name={icon}
            size={18}
            color={iconColor ?? colors.primary}
          />
        </View>
      )}
      <View>
        <Text style={s.title}>{title}</Text>
        {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
      </View>
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    row: {
      flexDirection:  'row',
      alignItems:     'center',
      paddingHorizontal: 20,
      marginBottom:   12,
      gap:            10,
    },
    iconWrap: {
      width:          36,
      height:         36,
      borderRadius:   10,
      alignItems:     'center',
      justifyContent: 'center',
    },
    title: {
      fontSize:      18,
      fontWeight:    '800',
      color:         c.text,
      letterSpacing: -0.3,
    },
    subtitle: {
      fontSize:  12,
      color:     c.textSecondary,
      marginTop: 1,
    },
  });

export default SectionHeader;