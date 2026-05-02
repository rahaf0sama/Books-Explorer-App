/**
 * Central color palette.
 * These raw values feed into ThemeContext — never use them directly in
 * components. Always consume via `useTheme().colors` so dark mode works.
 */

export const Palette = {
  // Brand
  indigo50:   '#EEF2FF',
  indigo100:  '#E0E7FF',
  indigo400:  '#818CF8',
  indigo500:  '#6366F1',
  indigo600:  '#4F46E5',
  indigo900:  '#1E1B4B',

  // Amber / accent
  amber300:   '#FCD34D',
  amber400:   '#FBBF24',
  amber500:   '#F59E0B',

  // Neutrals — Light
  gray50:     '#F8F7F4',
  gray100:    '#F1EFF9',
  gray200:    '#E5E7EB',
  gray400:    '#9CA3AF',
  gray500:    '#6B7280',
  gray900:    '#1A1A2E',

  // Neutrals — Dark
  dark900:    '#0F0E17',
  dark800:    '#1A1928',
  dark700:    '#232136',
  dark600:    '#2E2C45',
  dark400:    '#6B6A82',
  dark200:    '#A9A7C0',
  dark100:    '#E8E6F0',

  // Semantic
  red400:     '#F87171',
  red500:     '#EF4444',
  green400:   '#34D399',
  green500:   '#10B981',

  // Pure
  white:      '#FFFFFF',
  black:      '#000000',
  transparent: 'transparent',
} as const;

export type PaletteKey = keyof typeof Palette;