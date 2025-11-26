import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

// Web browser'ı doğru şekilde kapat
WebBrowser.maybeCompleteAuthSession();

// Google OAuth yapılandırması
// TODO: Google Cloud Console'dan Client ID'leri alın
// https://console.cloud.google.com/
const GOOGLE_WEB_CLIENT_ID = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';
const GOOGLE_IOS_CLIENT_ID = 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com';
const GOOGLE_ANDROID_CLIENT_ID = 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com';

export const useGoogleAuth = () => {
  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: GOOGLE_WEB_CLIENT_ID,
    iosClientId: GOOGLE_IOS_CLIENT_ID,
    androidClientId: GOOGLE_ANDROID_CLIENT_ID,
  });

  return { request, response, promptAsync };
};

export const signInWithGoogle = async (response) => {
  try {
    if (response?.type === 'success') {
      const { id_token } = response.params;

      // Firebase credential oluştur
      const credential = GoogleAuthProvider.credential(id_token);

      // Firebase'e giriş yap
      const userCredential = await signInWithCredential(auth, credential);
      const user = userCredential.user;

      // Kullanıcı ilk kez mi giriş yapıyor kontrol et
      const userDoc = await getDoc(doc(db, 'users', user.uid));

      if (!userDoc.exists()) {
        // Yeni kullanıcı - Firestore'a kaydet
        const username = user.email.split('@')[0]; // Email'den basit bir username oluştur

        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email,
          fullName: user.displayName,
          username: username,
          photoURL: user.photoURL,
          bio: '',
          followers: [],
          following: [],
          postsCount: 0,
          createdAt: new Date().toISOString(),
          provider: 'google',
        });
      }

      return { success: true, user };
    }

    return { success: false, error: 'Authentication cancelled or failed' };
  } catch (error) {
    console.error('Google sign in error:', error);
    return { success: false, error: error.message };
  }
};
