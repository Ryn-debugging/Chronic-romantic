# Chronic Romantic: Di Bawah Langit Harapan

**Simulasi Romansa & Visual Novel Interaktif HTML5** yang memadukan arsitektur JavaScript Canvas 2D berefisiensi tinggi, sintesis musik prosedural Web Audio API, dan narasi puitis yang mendalam.

---

## Pilar Arsitektur & Narasi

### 1. Atmosfer & Langit Harapan (`MeadowWorld.renderSkyOfHope` & `renderCumulusClouds`)
- **Gradien Langit Kontras Tinggi**: Menggunakan multi-stop Canvas `LinearGradient` dan `RadialGradient` yang memadukan biru safir zenith (`#104482`), biru langit cerah (`#2874c2`), hingga cakrawala keemasan hangat (`#ffe7b8`) yang kian menghangat seiring bertumbuhnya variabel **Kepekaan** pemain.
- **Awan Kumulus Megah**: Formasi awan kumulus berlapis (*base*, *mid*, *crown*, *crest*) dengan pencahayaan *rim-light* matahari putih-gading keemasan dan bayangan kontras tinggi di bagian dasar awan.
- **Sinar Harapan Sinematik (*Crepuscular God Rays*)**: Berkas sinar matahari diagonal dan partikel cahaya (*bokeh motes*) yang merepresentasikan impian sinematik protagonis (Raka) akan cinta yang murni.

### 2. Latar Pegunungan Jauh (`MeadowWorld.renderStaticBlueMountains`)
- **Pegunungan Biru Statis (0 Parallax)**: Tiga lapis siluet pegunungan biru bersalju yang tetap statis di kejauhan meskipun angin dan karakter bergerak di latar depan.
- **Metafora Naratif & Visual**: Merepresentasikan rintangan dingin dan **Jarak Emosional** (`100 - Kepekaan`) yang harus ditempuh untuk memahami hati pasangan yang tertutup. Kabut dingin di kaki pegunungan berangsur-angsur berubah menjadi kilau hangat keemasan ketika `Kepekaan` pemain meningkat.

### 3. Hamparan Padang Bunga Interaktif (`MeadowWorld.update` & `drawSingleWhiteFlower`)
- **Ratusan Bunga Putih Kecil & Bilah Rumput**: Tersebar di berbagai bidang kedalaman (*depth-sorted*) sehingga bunga di latar depan membingkai langkah kaki karakter.
- **Fisika Pegas Reaktif terhadap Koordinat Karakter**:
  - Setiap bunga putih menghitung jarak Euclidean terhadap koordinat `(x, y)` dan kecepatan lari `vx` dari Protagonis (**Raka**) maupun **Alya Kirana**.
  - Saat karakter berlari melewati koordinat bunga (`dist < interactionRadius`), bunga menerima impuls sudut (`angularVel`) yang membuatnya merunduk menyibak jalan lalu memantul kembali secara alami melalui persamaan pegas Hooke (`springForce = (windAngle - angle) * k`) dan *damping*.
  - Berlari melewati hamparan bunga juga menerbangkan partikel kelopak bunga putih (`PetalParticle`) ke udara.

### 4. Dinamika Karakter Tsundere (`TSUNDERE_DIALOGUE_ARRAY` di `js/narrative.js`)
- **Alya Kirana**: Karakter wanita yang ekspresif namun fluktuatif, divisualisasikan baik sebagai sprite animasi di tengah padang bunga maupun sebagai potret vektor SVG ekspresif di panel Visual Novel.
- **Struktur Array Dialog Tsun + Dere**:
  - `tsunSurface`: Penolakan tajam, nada defensif, dan keluhan di permukaan.
  - `dereHiddenCues` & `subtextHint`: Kepedulian tersembunyi (membawakan termos teh chamomile hangat, membersihkan debu rumput dengan saputangan, mempersempit jarak berdiri) yang dapat dianalisis pemain menggunakan fitur **"Baca Isyarat Hati (Subteks Dere)"**.

### 5. Resolusi & Kemenangan Naratif (`triggerResolutionVictory` & `AudioEngine`)
- Ketika variabel **`Kepekaan`** mencapai ambang kemenangan (`>= 70%`) di puncak cerita (atau melalui tombol **Demo Resolusi Lari Bersama** di HUD):
  1. **Animasi Transisi Halus**: Kilau cahaya putih-keemasan (`#transition-bloom`) menyapu layar diikuti hujan kelopak bunga putih.
  2. **Musik Ceria Prosedural**: `AudioEngine` melakukan *crossfade* otomatis dari tema piano kontemplatif menuju melodi mayor ceria (*"Langkah di Bawah Langit Harapan"*).
  3. **Adegan Berlari Bersama**: Raka dan Alya berlari berdampingan melintasi padang rumput luas, sementara ratusan bunga putih kecil meliuk dan berayun mengikuti koordinat langkah kaki mereka berdua.

---

## Struktur Proyek

```text
Chronic-romantic/
├── index.html          # Struktur utama HTML5, HUD Kepekaan, dan Panggung Visual Novel
├── css/
│   └── styles.css      # Desain sinematik daylight glassmorphism & tata letak responsif Android
├── js/
│   ├── audio.js        # Web Audio API synthesizer (Musik Kontemplatif, Musik Ceria & SFX)
│   ├── world.js        # Engine Canvas 2D (Langit, Awan Kumulus, Gunung Statis, Fisika Bunga)
│   ├── narrative.js    # Array Dialog Tsundere, Narasi Puitis, Resolusi & Potret SVG
│   └── main.js         # Pengendali utama game loop, input sentuh/keyboard, dan state Kepekaan
├── android/            # Proyek Android native (Capacitor v6, Fullscreen Immersive WebView, Ikon & Splash)
├── scripts/
│   └── build-web.js    # Skrip sinkronisasi aset HTML5 ke direktori www/
├── .github/workflows/
│   └── build-android-apk.yml # CI otomatis GitHub Actions untuk membangun Android APK
├── capacitor.config.json
├── package.json
└── README.md           # Dokumentasi arsitektur & panduan interaksi
```

## Cara Menjalankan (Web)

Buka `index.html` secara langsung di peramban modern atau jalankan server HTTP statis:

```bash
python3 -m http.server 8080
```

## Port Android APK (Capacitor)

Proyek ini telah di-*porting* menjadi aplikasi **Android APK** (`com.ryndebugging.chronicromantic`) dengan dukungan:
- **Fullscreen Immersive Mode** (`MainActivity.java`) & akselerasi perangkat keras (`hardwareAccelerated="true"`).
- **Kontrol Sentuh & Seret Padang Bunga** (*touch-drag* untuk menggerakkan karakter dan menyibak bunga putih kecil secara mulus di layar sentuh Android).
- **Tata Letak Responsif Portrait & Landscape** dengan dukungan *safe-area inset*.
- **Ikon Aplikasi Adaptif & Splash Screen Kustom** untuk seluruh kepadatan layar (`mdpi` – `xxxhdpi`).
- **100% Offline Playable** termasuk sintesis musik Web Audio API tanpa koneksi internet.

### Membangun APK Secara Lokal

Prasyarat: Node.js 20+, Java 17 (JDK), dan Android SDK Platform 34 (`ANDROID_HOME`).

```bash
npm install
npm run android:debug
# Output: android/app/build/outputs/apk/debug/app-debug.apk
```

Untuk *Release APK* bertanda tangan digital, atur variabel lingkungan `RELEASE_STORE_FILE`, `RELEASE_STORE_PASSWORD`, `RELEASE_KEY_ALIAS`, dan `RELEASE_KEY_PASSWORD`, lalu jalankan:

```bash
npm run android:release
# Output: android/app/build/outputs/apk/release/app-release.apk
```

