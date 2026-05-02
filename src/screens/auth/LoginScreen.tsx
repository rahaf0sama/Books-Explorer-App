import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView,
  ActivityIndicator, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AuthStackParamList } from '@/navigation/types';
import { useAuthStore } from '@/store';
import { loginUser } from '@/services/authService';
import { useTheme } from '@/hooks/useTheme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

const LoginScreen: React.FC<Props> = () => {
  const { colors } = useTheme();
  const { setUser, setLoading, setError, isLoading, error } = useAuthStore();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  // Shake animation for invalid input feedback
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10,  duration: 60,  useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 60,  useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 6,   duration: 50,  useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0,   duration: 50,  useNativeDriver: true }),
    ]).start();
  };

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setError('Please enter your username and password.');
      shake();
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const user = await loginUser({ username: username.trim(), password });
      setUser(user);
    } catch (err: any) {
      setError(err.message ?? 'Login failed. Please try again.');
      shake();
    } finally {
      setLoading(false);
    }
  };

  const s = styles(colors);

  return (
    <SafeAreaView style={s.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={s.header}>
            <View style={[s.logoWrap, { backgroundColor: colors.primarySoft }]}>
              <Ionicons name="book-outline" size={32} color={colors.primary} />
            </View>
            <Text style={s.title}>Books Explorer</Text>
            <Text style={s.subtitle}>Your personal reading universe</Text>
          </View>

          {/* Form Card */}
          <Animated.View
            style={[s.card, { transform: [{ translateX: shakeAnim }] }]}
          >
            <Text style={s.formTitle}>Sign in</Text>

            {/* Error Banner */}
            {error ? (
              <View style={s.errorBanner}>
                <Text style={s.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* Username */}
            <View style={s.fieldGroup}>
              <Text style={s.label}>Username</Text>
              <TextInput
                style={s.input}
                placeholder="e.g. emilys"
                placeholderTextColor={colors.textMuted}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
              />
            </View>

            {/* Password */}
            <View style={s.fieldGroup}>
              <Text style={s.label}>Password</Text>
              <View style={s.inputRow}>
                <TextInput
                  style={[s.input, { flex: 1 }]}
                  placeholder="••••••••"
                  placeholderTextColor={colors.textMuted}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPass}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />
                <TouchableOpacity
                  onPress={() => setShowPass((p) => !p)}
                  style={s.eyeBtn}
                >
                  <Ionicons 
                    name={showPass ? 'eye-off-outline' : 'eye-outline'} 
                    size={20} 
                    color={colors.textSecondary} 
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Submit */}
            <TouchableOpacity
              style={[s.loginBtn, isLoading && s.loginBtnDisabled]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.85}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={s.loginBtnText}>Sign In</Text>
              )}
            </TouchableOpacity>

            {/* Hint */}
            <Text style={s.hint}>
              Demo: username <Text style={{ fontWeight: '700' }}>emilys</Text>
              {'  '}·{'  '}
              password <Text style={{ fontWeight: '700' }}>emilyspass</Text>
            </Text>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = (c: ReturnType<typeof useTheme>['colors']) =>
  StyleSheet.create({
    safe:   { flex: 1, backgroundColor: c.background },
    scroll: { flexGrow: 1, justifyContent: 'center', padding: 24 },

    header: { alignItems: 'center', marginBottom: 40 },
    logoWrap: {
      width: 72,
      height: 72,
      borderRadius: 24,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
    },
    title:   { fontSize: 30, fontWeight: '800', color: c.text, letterSpacing: -0.5 },
    subtitle: { fontSize: 15, color: c.textSecondary, marginTop: 4 },

    card: {
      backgroundColor: c.card,
      borderRadius:    20,
      padding:         24,
      shadowColor:     '#000',
      shadowOffset:    { width: 0, height: 8 },
      shadowOpacity:   0.05,
      shadowRadius:    24,
      elevation:       8,
      borderWidth:     1,
      borderColor:     c.border,
    },
    formTitle: { fontSize: 22, fontWeight: '700', color: c.text, marginBottom: 20 },

    errorBanner: {
      backgroundColor: '#FEF2F2',
      borderRadius:    10,
      padding:         12,
      marginBottom:    16,
      borderLeftWidth: 3,
      borderLeftColor: c.error,
    },
    errorText: { color: c.error, fontSize: 13, fontWeight: '500' },

    fieldGroup:  { marginBottom: 16 },
    label:       { fontSize: 13, fontWeight: '600', color: c.textSecondary, marginBottom: 6 },
    input: {
      backgroundColor: c.surface,
      borderRadius:    12,
      paddingHorizontal: 14,
      paddingVertical:   13,
      fontSize:        15,
      color:           c.text,
      borderWidth:     1,
      borderColor:     c.border,
    },
    inputRow:  { flexDirection: 'row', alignItems: 'center' },
    eyeBtn:    { paddingHorizontal: 12, paddingVertical: 13 },

    loginBtn: {
      backgroundColor: c.primary,
      borderRadius:    14,
      paddingVertical: 15,
      alignItems:      'center',
      marginTop:       8,
    },
    loginBtnDisabled: { opacity: 0.65 },
    loginBtnText: { color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },

    hint: { textAlign: 'center', color: c.textMuted, fontSize: 12, marginTop: 16 },
  });

export default LoginScreen;