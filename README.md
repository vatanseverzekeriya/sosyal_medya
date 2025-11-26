# Z - Instagram Benzeri Sosyal Medya Uygulaması

React Native, Expo ve Firebase ile geliştirilmiş tam özellikli sosyal medya uygulaması.

## ✨ Mevcut Özellikler

### 🔐 Kimlik Doğrulama
- ✅ Email ve şifre ile kayıt olma
- ✅ Email ve şifre ile giriş yapma
- ✅ Google OAuth ile giriş (Sign in with Google)
- ✅ Otomatik oturum yönetimi
- ✅ Güvenli çıkış yapma
- ✅ Form validasyonu

### 📱 Ana Ekranlar
- ✅ **Kayıt Ekranı**: Modern tasarım, Google ile kayıt seçeneği
- ✅ **Giriş Ekranı**: Şifremi unuttum özelliği, Google ile giriş
- ✅ **Ana Sayfa (Feed)**: Post listesi, beğeni/yorum/paylaş butonları
- ✅ **Arama**: Kullanıcı ve içerik arama (geliştiriliyor)
- ✅ **Post Ekleme**: Fotoğraf/video paylaşma (geliştiriliyor)
- ✅ **Profil**: Kullanıcı bilgileri, istatistikler, post grid

### 🎨 Tasarım
- ✅ Koyu tema (Dark mode)
- ✅ Instagram tarzı UI/UX
- ✅ Responsive tasarım
- ✅ Tab navigasyonu
- ✅ Smooth animasyonlar

### 🔧 Teknik Özellikler
- ✅ Firebase Authentication
- ✅ Cloud Firestore database
- ✅ Firebase Storage (fotoğraf/video için hazır)
- ✅ Context API ile state yönetimi
- ✅ React Navigation
- ✅ Gerçek zamanlı veri senkronizasyonu

---

## 🚀 Hızlı Başlangıç

### 1. Bağımlılıkları Yükleyin

```bash
npm install
```

### 2. Firebase Kurulumu

⚠️ **ÖNEMLİ**: Uygulamanın çalışması için Firebase kurulumu gereklidir!

Detaylı Firebase kurulum talimatları için: **[FIREBASE_SETUP.md](./FIREBASE_SETUP.md)** dosyasına bakın.

Kısa özet:
1. Firebase Console'da proje oluşturun
2. Authentication, Firestore ve Storage'ı aktifleştirin
3. `config/firebase.js` dosyasını güncelleyin
4. Google OAuth için Client ID'leri alın
5. `services/authService.js` dosyasını güncelleyin

### 3. Uygulamayı Başlatın

```bash
npx expo start
```

### 4. Expo Go ile Test Edin

1. **Expo Go uygulamasını indirin:**
   - iOS: [App Store'dan Expo Go](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Play Store'dan Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **QR kodunu tarayın:**
   - iOS: Kamera uygulamasıyla QR kodunu tarayın
   - Android: Expo Go uygulamasındaki QR kod tarayıcıyı kullanın

3. **Uygulamayı kullanın:**
   - Kayıt olun veya Google ile giriş yapın
   - Feed'i görüntüleyin
   - Profilinizi kontrol edin

---

## 📁 Proje Yapısı

```
sosyal_medya/
├── config/
│   └── firebase.js          # Firebase yapılandırması
├── context/
│   └── AuthContext.js       # Authentication state yönetimi
├── screens/
│   ├── SignUpScreen.js      # Kayıt ekranı
│   ├── LoginScreen.js       # Giriş ekranı
│   ├── HomeScreen.js        # Ana sayfa/Feed
│   ├── SearchScreen.js      # Arama ekranı
│   ├── AddPostScreen.js     # Post ekleme
│   └── ProfileScreen.js     # Profil ekranı
├── services/
│   └── authService.js       # Google OAuth servisi
├── App.js                   # Ana uygulama ve navigasyon
├── FIREBASE_SETUP.md        # Firebase kurulum rehberi
└── package.json             # Bağımlılıklar
```

---

## 🎯 Gelecek Özellikler (Roadmap)

### Yakında (Öncelikli)
- [ ] **Post Paylaşma**: Fotoğraf ve video yükleme
- [ ] **Beğeni Sistemi**: Post'ları beğenme ve beğenileri görme
- [ ] **Yorum Sistemi**: Post'lara yorum yapma ve yanıtlama
- [ ] **Takip Sistemi**: Kullanıcıları takip etme/takipten çıkarma
- [ ] **Gerçek Feed**: Takip edilen kullanıcıların post'ları
- [ ] **Profil Düzenleme**: Profil fotoğrafı, bio güncelleme

### Orta Vadede
- [ ] **Direct Mesajlaşma**: Kullanıcılar arası mesajlaşma
- [ ] **Hikayeler (Stories)**: 24 saatlik hikaye paylaşma
- [ ] **Bildirimler**: Push notifications
- [ ] **Arama**: Kullanıcı ve hashtag arama
- [ ] **Keşfet Sayfası**: Öneri algoritması

### Uzun Vadede
- [ ] **Reels**: Kısa video paylaşma
- [ ] **Canlı Yayın**: Live streaming
- [ ] **IGTV**: Uzun video paylaşma
- [ ] **Marketplace**: Ürün satışı
- [ ] **Business Hesapları**: İş hesabı özellikleri
- [ ] **Analytics**: İstatistik paneli
- [ ] **Reklam Sistemi**: Sponsorlu içerik

---

## 🛠️ Teknoloji Stack

- **Frontend**: React Native
- **Framework**: Expo
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **Backend**: Firebase
  - Authentication (Email/Password + Google OAuth)
  - Cloud Firestore (NoSQL Database)
  - Cloud Storage (Media files)
  - Cloud Functions (gelecekte)
- **State Management**: Context API
- **UI**: Custom components, styled with StyleSheet

---

## 📱 Ekran Görüntüleri

### Kimlik Doğrulama
- **Sign Up**: Email/şifre ve Google ile kayıt
- **Log In**: Email/şifre ve Google ile giriş

### Ana Uygulama
- **Home Feed**: Post akışı, beğeni/yorum butonları
- **Profile**: Kullanıcı bilgileri ve istatistikler
- **Search**: Arama özelliği (geliştiriliyor)
- **Add Post**: Post oluşturma (geliştiriliyor)

---

## 🐛 Bilinen Sorunlar

1. **Google Sign In**: Expo Go'da bazı durumlarda yavaş çalışabilir
2. **Image Upload**: Henüz implement edilmedi
3. **Real-time Updates**: Feed'de gerçek zamanlı güncellemeler yok

---

## 🤝 Katkıda Bulunma

1. Bu repo'yu fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

---

## 📝 Lisans

Bu proje eğitim amaçlıdır.

---

## 📞 İletişim

Sorularınız için issue açabilirsiniz.

---

## 🎓 Öğrenme Kaynakları

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [Firebase Docs](https://firebase.google.com/docs)
- [React Navigation](https://reactnavigation.org/)

---

## ⚡ Performans İpuçları

1. **Image Optimization**: Resimleri yüklemeden önce sıkıştırın
2. **Lazy Loading**: Feed'de lazy loading kullanın
3. **Caching**: Firebase query'leri cache'leyin
4. **Pagination**: Sonsuz scroll için pagination kullanın

---

## 🔒 Güvenlik Notları

⚠️ **Önemli**:
- Firebase Security Rules'u production'da mutlaka güncelleyin
- API key'leri environment variables'da saklayın
- Test mode'u production'da kapatın
- User input'larını her zaman validate edin

---

## 🎉 Başarıyla Tamamlandı!

✅ Firebase + Google OAuth entegrasyonu
✅ Modern authentication sistemi
✅ Instagram benzeri UI/UX
✅ Temel navigasyon yapısı
✅ Profil yönetimi

**Sonraki adım**: Post paylaşma özelliğini ekleyin! 🚀
