# Firebase ve Google OAuth Kurulum Rehberi

Bu rehber, uygulamanızda Firebase ve Google OAuth'u nasıl kuracağınızı adım adım açıklar.

## 📋 Gereksinimler

- Google hesabı
- Bilgisayar (Firebase Console'a erişim için)
- İnternet bağlantısı

---

## 🔥 Adım 1: Firebase Projesi Oluşturma

### 1.1 Firebase Console'a Giriş

1. Tarayıcınızda şu adrese gidin: https://console.firebase.google.com/
2. Google hesabınızla giriş yapın
3. "Add project" veya "Proje ekle" butonuna tıklayın

### 1.2 Proje Oluşturma

1. **Proje adı**: `sosyal-medya-app` (veya istediğiniz bir isim)
2. "Continue" butonuna tıklayın
3. **Google Analytics**: İsterseniz aktif edin (önerilir)
4. "Create project" butonuna tıklayın
5. Proje hazır olduğunda "Continue" butonuna tıklayın

---

## 📱 Adım 2: Firebase'e Uygulama Ekleme

### 2.1 Web App Oluşturma

1. Firebase Console'da projenizin ana sayfasında olduğunuzdan emin olun
2. "Add app" veya uygulama ekle ikonuna (</>) tıklayın
3. **Web** platformunu seçin
4. **App nickname**: `Sosyal Medya Web` yazın
5. ✅ "Also set up Firebase Hosting" kutucuğunu işaretlemeyin
6. "Register app" butonuna tıklayın

### 2.2 Firebase Config Bilgilerini Kopyalama

Ekranda şuna benzer bir kod görünecek:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "sosyal-medya-xxxxx.firebaseapp.com",
  projectId: "sosyal-medya-xxxxx",
  storageBucket: "sosyal-medya-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

**Bu bilgileri kopyalayın!** Sonra kullanacağız.

"Continue to console" butonuna tıklayın.

---

## 🔐 Adım 3: Authentication Kurulumu

### 3.1 Authentication'ı Aktifleştirme

1. Sol menüden **"Build"** > **"Authentication"** seçin
2. "Get started" butonuna tıklayın

### 3.2 Email/Password Provider'ı Aktifleştirme

1. "Sign-in method" sekmesine tıklayın
2. **"Email/Password"** seçeneğini bulun ve tıklayın
3. İlk toggle'ı (Enable) **aktif** edin
4. "Email link (passwordless sign-in)" toggle'ını **kapalı** bırakın
5. "Save" butonuna tıklayın

### 3.3 Google Provider'ı Aktifleştirme

1. Aynı sayfada **"Google"** seçeneğini bulun ve tıklayın
2. Toggle'ı **aktif** edin
3. **"Project support email"** için email adresinizi seçin
4. "Save" butonuna tıklayın

---

## 🗄️ Adım 4: Firestore Database Kurulumu

### 4.1 Firestore Oluşturma

1. Sol menüden **"Build"** > **"Firestore Database"** seçin
2. "Create database" butonuna tıklayın
3. **Location**: Size en yakın bölgeyi seçin (örn: europe-west)
4. "Next" butonuna tıklayın

### 4.2 Security Rules

1. **"Start in test mode"** seçeneğini işaretleyin
   - ⚠️ Bu geliştirme aşaması için uygundur
   - Canlıya almadan önce güvenlik kurallarını güncellemelisiniz
2. "Create" butonuna tıklayın

---

## 📦 Adım 5: Storage Kurulumu

### 5.1 Storage Oluşturma

1. Sol menüden **"Build"** > **"Storage"** seçin
2. "Get started" butonuna tıklayın
3. **Security rules**: "Start in test mode" seçeneğini işaretleyin
4. "Next" butonuna tıklayın
5. **Location**: Firestore ile aynı bölgeyi seçin
6. "Done" butonuna tıklayın

---

## 🔑 Adım 6: Google OAuth Client ID'leri Alma

### 6.1 Google Cloud Console'a Giriş

1. Şu adrese gidin: https://console.cloud.google.com/
2. Üst kısımdan **Firebase projenizle aynı projeyi** seçin
   - Proje adı: `sosyal-medya-app` gibi görünmeli

### 6.2 OAuth Consent Screen

1. Sol menüden **"APIs & Services"** > **"OAuth consent screen"** seçin
2. **User Type**: "External" seçin
3. "Create" butonuna tıklayın
4. Formları doldurun:
   - **App name**: `Sosyal Medya`
   - **User support email**: Email adresiniz
   - **Developer contact**: Email adresiniz
5. "Save and Continue" butonuna tıklayın
6. Scopes sayfasında: "Save and Continue"
7. Test users sayfasında: "Save and Continue"
8. "Back to Dashboard" butonuna tıklayın

### 6.3 Credentials Oluşturma

1. Sol menüden **"APIs & Services"** > **"Credentials"** seçin
2. Üstte **"+ CREATE CREDENTIALS"** butonuna tıklayın
3. **"OAuth client ID"** seçin

#### Web Client (iOS için gerekli)

1. **Application type**: "Web application"
2. **Name**: `Sosyal Medya Web Client`
3. **Authorized JavaScript origins**:
   - `https://auth.expo.io`
4. **Authorized redirect URIs**:
   - `https://auth.expo.io/@your-expo-username/sosyal-medya`
   - (your-expo-username yerine kendi Expo kullanıcı adınızı yazın)
5. "Create" butonuna tıklayın
6. **Client ID'yi kopyalayın** (örn: `123456-abcdef.apps.googleusercontent.com`)

#### Android Client (Opsiyonel)

1. Tekrar "CREATE CREDENTIALS" > "OAuth client ID"
2. **Application type**: "Android"
3. **Name**: `Sosyal Medya Android`
4. **Package name**: `com.anonymous.sosyalmedya` (package.json'dan alın)
5. **SHA-1 certificate**: (Geliştirme için boş bırakılabilir)
6. "Create" butonuna tıklayın
7. **Client ID'yi kopyalayın**

---

## ⚙️ Adım 7: Proje Dosyalarını Güncelleme

### 7.1 Firebase Config Güncelleme

`config/firebase.js` dosyasını açın ve Firebase Console'dan kopyaladığınız bilgileri yapıştırın:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXX",        // Firebase Console'dan
  authDomain: "sosyal-medya-xxxxx.firebaseapp.com", // Firebase Console'dan
  projectId: "sosyal-medya-xxxxx",                  // Firebase Console'dan
  storageBucket: "sosyal-medya-xxxxx.appspot.com",  // Firebase Console'dan
  messagingSenderId: "123456789012",                // Firebase Console'dan
  appId: "1:123456789012:web:abcdef123456"          // Firebase Console'dan
};
```

### 7.2 Google OAuth Config Güncelleme

`services/authService.js` dosyasını açın ve Google Cloud Console'dan kopyaladığınız Client ID'leri yapıştırın:

```javascript
const GOOGLE_WEB_CLIENT_ID = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';
const GOOGLE_IOS_CLIENT_ID = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com'; // Web ile aynı
const GOOGLE_ANDROID_CLIENT_ID = 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com';
```

**Not**: iOS için WEB_CLIENT_ID kullanılır!

---

## ✅ Adım 8: Test Etme

### 8.1 Uygulamayı Başlatma

```bash
npx expo start
```

### 8.2 Kayıt Testi

1. Expo Go'dan uygulamayı açın
2. "Sign up" ekranında:
   - Email girin
   - Full Name girin
   - Username girin
   - Password girin (en az 6 karakter)
3. "Sign up" butonuna tıklayın
4. Başarılı olursa Ana Sayfa'ya yönlendirileceksiniz

### 8.3 Google ile Giriş Testi

1. "Sign up with Google" butonuna tıklayın
2. Google hesabınızı seçin
3. İzinleri onaylayın
4. Ana Sayfa'ya yönlendirileceksiniz

### 8.4 Firebase Console'da Kontrol

1. Firebase Console'da "Authentication" > "Users" sekmesine gidin
2. Yeni oluşturduğunuz kullanıcıyı görmelisiniz
3. "Firestore Database" > "Data" sekmesinde "users" collection'ı oluşmuş olmalı

---

## 🐛 Yaygın Sorunlar ve Çözümleri

### Problem: "Firebase: Error (auth/invalid-api-key)"

**Çözüm**: `config/firebase.js` dosyasındaki API key'in doğru olduğundan emin olun.

### Problem: Google Sign In çalışmıyor

**Çözümler**:
1. Client ID'lerin doğru olduğundan emin olun
2. Redirect URI'ların doğru ayarlandığından emin olun
3. Google Provider'ın Firebase Authentication'da aktif olduğunu kontrol edin

### Problem: "Network request failed"

**Çözüm**:
1. İnternet bağlantınızı kontrol edin
2. Firebase Console'da projenin aktif olduğundan emin olun
3. Firestore ve Authentication'ın düzgün kurulduğunu kontrol edin

---

## 🎉 Tebrikler!

Artık Firebase ve Google OAuth başarıyla kuruldu! Uygulama şu özelliklere sahip:

✅ Email/Şifre ile kayıt
✅ Google ile giriş
✅ Kullanıcı profili
✅ Firestore database
✅ Cloud storage
✅ Gerçek zamanlı authentication

Sonraki adımlar için ana README.md dosyasına bakın!
