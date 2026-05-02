import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface Props {
  icon?:    React.ReactNode;  
  emoji?:   string;           
  title:    string;
  message:  string;
}

const EmptyState: React.FC<Props> = ({ icon, emoji, title, message }) => {
  const { colors } = useTheme();
  const s = styles(colors);

  return (
    <View style={s.container}>
      <View style={s.iconWrap}>
        {icon ? icon : <Text style={s.emoji}>{emoji}</Text>}
      </View>
      <Text style={s.title}>{title}</Text>
      <Text style={s.message}>{message}</Text>
    </View>
  );
};

const styles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    container: {
      flex:           1,
      alignItems:     'center',
      justifyContent: 'center',
      padding:        40,
      gap:            12,
    },
    iconWrap: {
      width:           100,
      height:          100,
      borderRadius:    50,
      backgroundColor: c.surface,
      alignItems:      'center',
      justifyContent:  'center',
      marginBottom:    8,
    },
    emoji:   { fontSize: 48 },
    title:   {
      fontSize:   20,
      fontWeight: '800',
      color:      c.text,
      textAlign:  'center',
    },
    message: {
      fontSize:   14,
      color:      c.textSecondary,
      textAlign:  'center',
      lineHeight: 22,
    },
  });

export default EmptyState;