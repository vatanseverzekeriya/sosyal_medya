import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import ROUTES from '../src/navigation/routeNames';

const MATTE_BLACK = '#050505';
const SOFT_WHITE = '#f5f5f5';
const FONT_STACK = Platform.select({ ios: 'Times New Roman', android: 'serif' });

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { signIn } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Eksik Bilgi', 'Email ve şifre alanları zorunludur.');
      return;
    }

    setLoading(true);
    const result = await signIn(email, password);
    setLoading(false);

    if (!result.success) {
      Alert.alert('Giriş Hatası', result.error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>Z</Text>
          <Text style={styles.logoSubtitle}>Mat siyah evine hoş geldin</Text>
        </View>

        <Text style={styles.title}>Giriş Yap</Text>
        <Text style={styles.subtitle}>Z topluluğuna erişmek için bilgilerini gir</Text>

        <View style={styles.formCard}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#777"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            placeholder="Şifre"
            placeholderTextColor="#777"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
          />

          <TouchableOpacity style={styles.ghostButton}>
            <Text style={styles.ghostButtonText}>Şifremi unuttum</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.primaryButton, loading && styles.disabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={MATTE_BLACK} />
          ) : (
            <Text style={styles.primaryButtonText}>Mat Evrene Giriş</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate(ROUTES.AUTH.SIGN_UP)}
        >
          <Text style={styles.secondaryButtonText}>Yeni Z hesabı oluştur</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MATTE_BLACK,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    fontSize: 92,
    color: SOFT_WHITE,
    fontFamily: FONT_STACK,
  },
  logoSubtitle: {
    marginTop: 6,
    color: '#777',
    fontFamily: FONT_STACK,
  },
  title: {
    textAlign: 'center',
    color: SOFT_WHITE,
    fontSize: 40,
    fontFamily: FONT_STACK,
  },
  subtitle: {
    textAlign: 'center',
    color: '#888',
    fontSize: 16,
    marginBottom: 28,
    fontFamily: FONT_STACK,
  },
  formCard: {
    backgroundColor: '#080808',
    borderColor: '#131313',
    borderWidth: 1,
    borderRadius: 22,
    padding: 24,
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#0c0c0c',
    borderColor: '#181818',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    color: SOFT_WHITE,
    fontFamily: FONT_STACK,
    fontSize: 16,
    marginBottom: 16,
  },
  ghostButton: {
    alignSelf: 'flex-end',
  },
  ghostButtonText: {
    color: SOFT_WHITE,
    textDecorationLine: 'underline',
    fontFamily: FONT_STACK,
  },
  primaryButton: {
    backgroundColor: SOFT_WHITE,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: MATTE_BLACK,
    fontSize: 18,
    fontFamily: FONT_STACK,
  },
  secondaryButton: {
    borderColor: '#1c1c1c',
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  secondaryButtonText: {
    color: SOFT_WHITE,
    fontFamily: FONT_STACK,
  },
  disabled: {
    opacity: 0.7,
  },
});
