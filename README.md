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
│   └── styles.css      # Desain sinematik daylight glassmorphism & animasi transisi
├── js/
│   ├── audio.js        # Web Audio API synthesizer (Musik Kontemplatif, Musik Ceria & SFX)
│   ├── world.js        # Engine Canvas 2D (Langit, Awan Kumulus, Gunung Statis, Fisika Bunga)
│   ├── narrative.js    # Array Dialog Tsundere, Narasi Puitis, Resolusi & Potret SVG
│   └── main.js         # Pengendali utama game loop, input, dan state Kepekaan
└── README.md           # Dokumentasi arsitektur & panduan interaksi
```

## Cara Menjalankan

Buka `index.html` secara langsung di peramban modern atau jalankan server HTTP statis:

```bash
python3 -m http.server 8080
```
