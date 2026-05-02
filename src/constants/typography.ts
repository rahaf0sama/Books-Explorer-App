import { Platform } from 'react-native';

/**
 * Typography scale.
 * All font sizes follow a Major Third (1.25×) type scale from a 13px base.
 * Usage: import { FontSize, FontWeight, LineHeight } from '@/constants/typography'
 */

export const FontSize = {
  xs:   11,   // meta, timestamps
  sm:   13,   // secondary text, labels
  base: 15,   // body text, inputs
  md:   17,   // subheadings, button text
  lg:   20,   // section headers
  xl:   24,   // card headings
  '2xl': 28,  // screen headings
  '3xl': 32,  // onboarding titles
  '4xl': 40,  // hero display
} as const;

export const FontWeight = {
  regular:   '400' as const,
  medium:    '500' as const,
  semibold:  '600' as const,
  bold:      '700' as const,
  extrabold: '800' as const,
} as const;

export const LineHeight = {
  tight:   1.2,
  snug:    1.35,
  normal:  1.5,
  relaxed: 1.625,
  loose:   1.75,
} as const;

export const LetterSpacing = {
  tighter: -0.5,
  tight:   -0.3,
  normal:  0,
  wide:    0.3,
  wider:   0.8,
  caps:    1.2,
} as const;

/**
 * Platform-aware font family.
 * On iOS uses SF Pro (system), on Android uses Roboto (system).
 * Swap these strings if you add a custom font (e.g. via expo-font).
 */
export const FontFamily = {
  sans: Platform.select({ ios: 'System', android: 'Roboto', default: 'System' }),
  mono: Platform.select({ ios: 'Courier New', android: 'monospace', default: 'monospace' }),
} as const;