import { useContext } from 'react';
import { ThemeContext } from '@/context/ThemeContext';

/**
 * Primary hook for consuming theme inside any component.
 * Usage: const { colors, isDark, toggleTheme } = useTheme();
 */
export const useTheme = () => useContext(ThemeContext);