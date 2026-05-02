import React, { useEffect, useRef } from 'react';
import { Animated, ViewStyle, StyleSheet, View } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface Props {
  width:        number | string;
  height:       number;
  borderRadius?: number;
  style?:       ViewStyle;
}

/**
 * Animated shimmer skeleton.
 * Uses a looping opacity pulse — works on both iOS and Android
 * without requiring a gradient library.
 */
const SkeletonLoader: React.FC<Props> = ({
  width, height, borderRadius = 8, style
}) => {
  const { colors } = useTheme();
  const opacity    = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1,   duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ])
    ).start();
    return () => opacity.stopAnimation();
  }, []);

  return (
    <Animated.View
      style={[
        { width, height, borderRadius, backgroundColor: colors.skeleton, opacity },
        style,
      ]}
    />
  );
};

export default SkeletonLoader;