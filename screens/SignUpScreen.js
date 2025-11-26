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
import { isDisposableEmail } from '../utils/tempMail';
import ROUTES from '../src/navigation/routeNames';

const MATTE_BLACK = '#050505';
const SOFT_WHITE = '#f5f5f5';
const ACCENT = '#6d8cff';
const FONT_STACK = Platform.select({ ios: 'Times New Roman', android: 'serif' });

const INITIAL_FORM = {
  email: '',
  fullName: '',
  username: '',
  password: '',
  phone: '',
};

export default function SignUpScreen({ navigation }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [verificationMethod, setVerificationMethod] = useState('email');
  const [sendingCode, setSendingCode] = useState(false);

  const handleInputChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validateInputs = () => {
    const { email, fullName, username, password, phone } = form;

    if (!email || !fullName || !username || !password) {
      Alert.alert('Eksik Bilgi', 'Lütfen tüm zorunlu alanları doldurun.');
      return false;
    }

    if (password.length < 6) {
      Alert.alert('Şifre Hatası', 'Şifre en az 6 karakter olmalıdır.');
      return false;
    }

    if (verificationMethod === 'email') {
      if (!email.includes('@')) {
        Alert.alert('Email Hatası', 'Geçerli bir email adresi girin.');
        return false;
      }

      if (isDisposableEmail(email)) {
        Alert.alert(
          'Geçersiz Email',
          'Geçici email adresleri ile kayıt yapılamaz. Lütfen gerçek email kullanın.'
        );
        return false;
      }
    } else if (!phone || phone.replace(/\D/g, '').length < 10) {
      Alert.alert('Telefon Hatası', 'Geçerli bir telefon numarası girin.');
      return false;
    }

    return true;
  };

  const handleSendCode = () => {
    if (sendingCode) {
      return;
    }

    if (!validateInputs()) {
      return;
    }

    setSendingCode(true);
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    setTimeout(() => {
      setSendingCode(false);
      navigation.navigate(ROUTES.AUTH.VERIFICATION, {
        verificationMethod,
        verificationTarget: verificationMethod === 'email' ? form.email : form.phone,
        code,
        formData: form,
      });
    }, 400);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>Z</Text>
          <Text style={styles.logoSubtitle}>Mat siyah sahneye hoş geldin</Text>
        </View>

        <Text style={styles.title}>Yeni hesabını kur</Text>
        <Text style={styles.subtitle}>
          Kullanıcı adını, ismini ve doğrulama tercihlerini belirle
        </Text>

        <View style={styles.methodToggle}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              verificationMethod === 'email' && styles.toggleButtonActive,
            ]}
            onPress={() => setVerificationMethod('email')}
          >
            <Text
              style={[
                styles.toggleButtonText,
                verificationMethod === 'email' && styles.toggleButtonTextActive,
              ]}
            >
              Email Doğrulaması
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleButton,
              verificationMethod === 'phone' && styles.toggleButtonActive,
            ]}
            onPress={() => setVerificationMethod('phone')}
          >
            <Text
              style={[
                styles.toggleButtonText,
                verificationMethod === 'phone' && styles.toggleButtonTextActive,
              ]}
            >
              Telefon Doğrulaması
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputGroup}>
          <TextInput
            style={styles.input}
            placeholder="Kullanıcı adı"
            placeholderTextColor="#777"
            value={form.username}
            onChangeText={(value) => handleInputChange('username', value)}
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Ad Soyad"
            placeholderTextColor="#777"
            value={form.fullName}
            onChangeText={(value) => handleInputChange('fullName', value)}
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#777"
            value={form.email}
            onChangeText={(value) => handleInputChange('email', value)}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Telefon (+905...)"
            placeholderTextColor="#777"
            value={form.phone}
            onChangeText={(value) => handleInputChange('phone', value)}
            keyboardType="phone-pad"
          />

          <TextInput
            style={styles.input}
            placeholder="Şifre"
            placeholderTextColor="#777"
            value={form.password}
            onChangeText={(value) => handleInputChange('password', value)}
            secureTextEntry
            autoCapitalize="none"
          />
        </View>

        <View style={styles.helperCard}>
          <Text style={styles.helperTitle}>Güvenlik Köpüğü</Text>
          <Text style={styles.helperText}>
            {verificationMethod === 'email'
              ? 'Gerçek email adresleri gerekli. Temp mail ile kayıt engellenir ve 6 haneli kod gönderilir.'
              : 'Telefon doğrulaması seçildiğinde SMS ile 6 haneli kod gönderilir. Numaranı uluslararası formatta yaz.'}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.actionButton, sendingCode && styles.buttonDisabled]}
          onPress={handleSendCode}
          disabled={sendingCode}
        >
          {sendingCode ? (
            <ActivityIndicator color={MATTE_BLACK} />
          ) : (
            <Text style={styles.actionButtonText}>Kodu Gönder</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate(ROUTES.AUTH.LOGIN)}>
          <Text style={styles.secondaryAction}>
            Zaten hesabın var mı? <Text style={styles.link}>Giriş yap</Text>
          </Text>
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
    paddingHorizontal: 28,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    fontSize: 80,
    color: SOFT_WHITE,
    fontFamily: FONT_STACK,
    letterSpacing: 2,
  },
  logoSubtitle: {
    marginTop: 6,
    color: '#888',
    fontSize: 14,
    fontFamily: FONT_STACK,
  },
  title: {
    fontSize: 42,
    color: SOFT_WHITE,
    fontFamily: FONT_STACK,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#888',
    marginTop: 8,
    marginBottom: 24,
    fontFamily: FONT_STACK,
    fontSize: 16,
  },
  methodToggle: {
    flexDirection: 'row',
    backgroundColor: '#0f0f0f',
    borderRadius: 16,
    padding: 4,
    marginBottom: 20,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#1c1c1c',
    borderColor: ACCENT,
    borderWidth: 1,
  },
  toggleButtonText: {
    color: '#666',
    fontFamily: FONT_STACK,
    fontSize: 14,
  },
  toggleButtonTextActive: {
    color: SOFT_WHITE,
  },
  inputGroup: {
    marginBottom: 18,
  },
  input: {
    backgroundColor: '#0d0d0d',
    borderColor: '#1f1f1f',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 16,
    color: SOFT_WHITE,
    marginBottom: 14,
    fontFamily: FONT_STACK,
    fontSize: 16,
  },
  helperCard: {
    backgroundColor: '#0c0c0c',
    borderColor: '#1f1f1f',
    borderWidth: 1,
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  helperTitle: {
    color: SOFT_WHITE,
    fontSize: 16,
    marginBottom: 6,
    fontFamily: FONT_STACK,
  },
  helperText: {
    color: '#9a9a9a',
    fontFamily: FONT_STACK,
    fontSize: 14,
    lineHeight: 20,
  },
  actionButton: {
    backgroundColor: SOFT_WHITE,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  actionButtonText: {
    color: MATTE_BLACK,
    fontSize: 18,
    fontFamily: FONT_STACK,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  secondaryAction: {
    textAlign: 'center',
    color: '#999',
    fontFamily: FONT_STACK,
    fontSize: 16,
  },
  link: {
    color: SOFT_WHITE,
    textDecorationLine: 'underline',
  },
});
