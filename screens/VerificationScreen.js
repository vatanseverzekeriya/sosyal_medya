import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { maskContact } from '../utils/tempMail';

const MATTE_BLACK = '#050505';
const SOFT_WHITE = '#f5f5f5';
const FONT_STACK = Platform.select({ ios: 'Times New Roman', android: 'serif' });

export default function VerificationScreen({ route, navigation }) {
  const params = route?.params;
  const { signUp } = useAuth();

  const [expectedCode, setExpectedCode] = useState(params?.code);
  const [codeInput, setCodeInput] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [resendInfo, setResendInfo] = useState('');

  const maskedTarget = useMemo(
    () => maskContact(params?.verificationTarget || ''),
    [params?.verificationTarget]
  );

  if (!params?.formData) {
    return (
      <View style={styles.voidState}>
        <Text style={styles.voidText}>Doğrulama verisi eksik.</Text>
        <TouchableOpacity onPress={() => navigation.replace('SignUp')} style={styles.voidButton}>
          <Text style={styles.voidButtonText}>Kayıt ekranına dön</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleVerify = async () => {
    if (codeInput.length !== 6) {
      Alert.alert('Kod Eksik', '6 haneli kodu eksiksiz girin.');
      return;
    }

    if (codeInput !== expectedCode) {
      Alert.alert('Kod Hatalı', 'Girdiğiniz kod eşleşmedi. Tekrar deneyin.');
      return;
    }

    setVerifying(true);
    const result = await signUp(
      params.formData.email,
      params.formData.password,
      params.formData.fullName,
      params.formData.username,
      params.formData.phone,
      params.verificationMethod
    );
    setVerifying(false);

    if (!result.success) {
      Alert.alert('Kayıt Hatası', result.error || 'Bir şeyler ters gitti.');
      return;
    }

    // AuthContext kullanıcıyı yönlendirecek, bu ekranı kapat.
    navigation.popToTop();
  };

  const handleResend = () => {
    const newCode = Math.floor(100000 + Math.random() * 900000).toString();
    setExpectedCode(newCode);
    setCodeInput('');
    setResendInfo(`Yeni kod gönderildi: ${newCode}`);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.surface}>
        <Text style={styles.logo}>Z</Text>
        <Text style={styles.title}>6 Haneli Kod</Text>
        <Text style={styles.subtitle}>
          {params.verificationMethod === 'email'
            ? `Kod eposta kutuna gönderildi (${maskedTarget})`
            : `Kod SMS olarak gönderildi (${maskedTarget})`}
        </Text>
        {__DEV__ && (
          <Text style={styles.demoHint}>Test için kod: {expectedCode}</Text>
        )}

        <TextInput
          value={codeInput}
          onChangeText={(value) => setCodeInput(value.replace(/[^0-9]/g, '').slice(0, 6))}
          keyboardType="number-pad"
          maxLength={6}
          placeholder="••••••"
          placeholderTextColor="#555"
          style={styles.codeInput}
          textAlign="center"
        />

        {resendInfo ? <Text style={styles.resendInfo}>{resendInfo}</Text> : null}

        <TouchableOpacity
          style={[styles.verifyButton, verifying && styles.disabledButton]}
          onPress={handleVerify}
          disabled={verifying}
        >
          {verifying ? (
            <ActivityIndicator color={MATTE_BLACK} />
          ) : (
            <Text style={styles.verifyButtonText}>Doğrula ve Oluştur</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={handleResend}>
          <Text style={styles.resendText}>Kod ulaşmadı mı? Yeniden gönder</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Bilgileri güncelle</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MATTE_BLACK,
    justifyContent: 'center',
    padding: 24,
  },
  surface: {
    backgroundColor: '#080808',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#151515',
    padding: 24,
  },
  logo: {
    fontSize: 54,
    color: SOFT_WHITE,
    alignSelf: 'center',
    fontFamily: FONT_STACK,
  },
  title: {
    marginTop: 12,
    textAlign: 'center',
    color: SOFT_WHITE,
    fontSize: 28,
    fontFamily: FONT_STACK,
  },
  subtitle: {
    textAlign: 'center',
    color: '#8d8d8d',
    marginTop: 6,
    fontFamily: FONT_STACK,
    fontSize: 16,
  },
  codeInput: {
    marginTop: 28,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#1f1f1f',
    backgroundColor: '#0f0f0f',
    color: SOFT_WHITE,
    fontSize: 28,
    letterSpacing: 12,
    paddingVertical: Platform.OS === 'ios' ? 18 : 12,
    fontFamily: FONT_STACK,
  },
  verifyButton: {
    marginTop: 32,
    backgroundColor: SOFT_WHITE,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  verifyButtonText: {
    color: MATTE_BLACK,
    fontSize: 18,
    fontFamily: FONT_STACK,
  },
  disabledButton: {
    opacity: 0.7,
  },
  resendText: {
    color: SOFT_WHITE,
    textAlign: 'center',
    marginTop: 18,
    textDecorationLine: 'underline',
    fontFamily: FONT_STACK,
  },
  demoHint: {
    marginTop: 10,
    textAlign: 'center',
    color: '#6d8cff',
    fontFamily: FONT_STACK,
  },
  backText: {
    color: '#7a7a7a',
    textAlign: 'center',
    marginTop: 12,
    fontFamily: FONT_STACK,
  },
  resendInfo: {
    color: '#6d8cff',
    textAlign: 'center',
    marginTop: 12,
    fontFamily: FONT_STACK,
  },
  voidState: {
    flex: 1,
    backgroundColor: MATTE_BLACK,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  voidText: {
    color: SOFT_WHITE,
    fontSize: 18,
    marginBottom: 16,
    textAlign: 'center',
    fontFamily: FONT_STACK,
  },
  voidButton: {
    borderWidth: 1,
    borderColor: SOFT_WHITE,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
  },
  voidButtonText: {
    color: SOFT_WHITE,
    fontFamily: FONT_STACK,
  },
});
