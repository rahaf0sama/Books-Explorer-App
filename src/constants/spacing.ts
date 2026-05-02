/**
 * Spacing scale — all values are multiples of 4px.
 * Named tokens keep layout consistent and refactorable.
 *
 * Usage:
 *   import { Spacing } from '@/constants/spacing'
 *   paddingHorizontal: Spacing.lg
 */

export const Spacing = {
  '0':   0,
  px:    1,
  '0.5': 2,
  '1':   4,
  '1.5': 6,
  '2':   8,
  '2.5': 10,
  '3':   12,
  '4':   16,
  '5':   20,
  '6':   24,
  '7':   28,
  '8':   32,
  '10':  40,
  '12':  48,
  '14':  56,
  '16':  64,
} as const;

// Semantic aliases for the most common uses
export const Layout = {
  screenPadding:   Spacing['5'],   // 20px — horizontal screen padding
  cardPadding:     Spacing['4'],   // 16px — inside card components
  sectionGap:      Spacing['7'],   // 28px — vertical gap between sections
  itemGap:         Spacing['3'],   // 12px — gap between list items
  borderRadius: {
    sm:  6,
    md:  10,
    lg:  14,
    xl:  20,
    full: 9999,
  },
} as const;

export type SpacingKey = keyof typeof Spacing;