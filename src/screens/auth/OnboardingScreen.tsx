import React, { useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  FlatList, Animated, useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AuthStackParamList } from '@/navigation/types';
import { useTheme } from '@/hooks/useTheme';

const SLIDES = [
  {
    key: 'discover',
    icon: 'compass-outline',
    color: '#FF6B6B',
    title: 'Discover Millions\nof Books',
    subtitle: 'Explore trending, new releases, and timeless classics — all powered by the Open Library.',
  },
  {
    key: 'track',
    icon: 'bookmark-outline',
    color: '#4ECDC4',
    title: 'Track Your\nReading Journey',
    subtitle: 'Move books between "Want to Read", "Reading", and "Finished" with a single tap.',
  },
  {
    key: 'collect',
    icon: 'heart-outline',
    color: '#FFD93D',
    title: 'Build Your\nPersonal Collection',
    subtitle: 'Save favorites and curate reading lists that persist across every session.',
  },
];

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeIndex, setActiveIndex] = useState(0);

  const isLast = activeIndex === SLIDES.length - 1;

  const goNext = () => {
    if (isLast) {
      navigation.replace('Login');
    } else {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
    }
  };

  const skip = () => navigation.replace('Login');

  const s = styles(colors);

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.topBar}>
        <TouchableOpacity onPress={skip}>
          <Text style={s.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <Animated.FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
        onMomentumScrollEnd={(e) => setActiveIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[s.slide, { width }]}>
            <View style={[s.iconWrap, { backgroundColor: item.color + '15' }]}>
              <Ionicons name={item.icon as any} size={80} color={item.color} />
            </View>
            <Text style={s.slideTitle}>{item.title}</Text>
            <Text style={s.slideSubtitle}>{item.subtitle}</Text>
          </View>
        )}
      />

      <View style={s.footer}>
        <View style={s.dotsRow}>
          {SLIDES.map((_, i) => (
            <Animated.View
              key={i}
              style={[
                s.dot,
                {
                  opacity: scrollX.interpolate({
                    inputRange: [(i - 1) * width, i * width, (i + 1) * width],
                    outputRange: [0.3, 1, 0.3],
                    extrapolate: 'clamp',
                  }),
                  width: scrollX.interpolate({
                    inputRange: [(i - 1) * width, i * width, (i + 1) * width],
                    outputRange: [8, 20, 8],
                    extrapolate: 'clamp',
                  }),
                },
              ]}
            />
          ))}
        </View>

        <TouchableOpacity style={s.ctaBtn} onPress={goNext} activeOpacity={0.8}>
          <Text style={s.ctaText}>{isLast ? 'Get Started' : 'Continue'}</Text>
          <Ionicons name="arrow-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = (c: ReturnType<typeof useTheme>['colors']) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: c.background },
  topBar: { alignItems: 'flex-end', padding: 24 },
  skipText: { fontSize: 15, color: c.textSecondary, fontWeight: '600' },
  slide: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  iconWrap: { width: 180, height: 180, borderRadius: 90, alignItems: 'center', justifyContent: 'center', marginBottom: 50 },
  slideTitle: { fontSize: 32, fontWeight: '800', color: c.text, textAlign: 'center', lineHeight: 40, marginBottom: 16 },
  slideSubtitle: { fontSize: 16, color: c.textSecondary, textAlign: 'center', lineHeight: 24, paddingHorizontal: 10 },
  footer: { padding: 24, gap: 30 },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  dot: { height: 8, borderRadius: 4, backgroundColor: c.primary },
  ctaBtn: { backgroundColor: c.primary, flexDirection: 'row', gap: 10, borderRadius: 16, paddingVertical: 18, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: '#fff', fontSize: 17, fontWeight: '700' },
});

export default OnboardingScreen;