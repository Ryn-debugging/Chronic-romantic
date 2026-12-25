# Chronic Romantic: Di Bawah Langit Harapan (Portrait Mobile Edition)

**Simulasi Romansa Eksplorasi 2.5D & Visual Novel Interaktif HTML5 / Android APK** yang dirancang khusus untuk kenyamanan layar **Portrait HP** (*Thumb-Zone Ergonomics*), memadukan animasi karakter multi-sendi 60 FPS, sintesis musik prosedural Web Audio API, dan **4 Multi-Ending Filosofis Friedrich Nietzsche**.

---

## Fitur Utama Versi Pengembangan Tuntas

### 1. UI/UX Ergonomis Khusus Layar HP Portrait (`index.html` & `css/styles.css`)
- **Layar Judul Sinematik & Auto-Save Offline (`localStorage`)**: Menyimpan progres babak, koleksi item kenangan (`0/5`), dan galeri ending yang sudah terbuka (`0/4`) secara otomatis.
- **Compact Top Status Pill (1 Baris Ringkas)**: Menggantikan tumpukan kartu lama agar **>85% layar Portrait menampilkan dunia langit, pegunungan, dan padang bunga**. Tap pada pill atas untuk membuka detail *Jarak Pegunungan Biru* dan lokasi.
- **Kontrol Jempol Bawah (*Thumb-Zone Controls*)**:
  - **Jempol Kiri**: *Floating Virtual Analog Joystick* 2.5D (geser pelan untuk berjalan santai, geser penuh untuk berlari menyibak bunga).
  - **Jempol Kanan**: Tombol **Lompat (`⤴`)**, **Lari Cepat (`💨`)**, serta **Tombol Aksi Kontekstual Besar (`💬 Bicara dengan Alya` / `🍵 Periksa Item`)** yang otomatis menyala saat mendekati target.
  - **Bottom Sheet Menu**: Seluruh menu sekunder (*Suara, Getar/Haptic, Log Narasi, Galeri 4 Ending Nietzsche, Demo Lari Bersama*) tersimpan rapi dalam *drawer* bawah yang mudah dijangkau satu jempol.

### 2. Animasi Karakter Multi-Sendi & Kamera Scrolling 4 Zona (`js/world.js`)
- **Kinematika Prosedural 2-Sendi (*2-Bone Limb Kinematics*)**: Lutut dan siku menekuk alami saat melangkah/berlari/melompat, dilengkapi kemiringan badan (*body lean*), efek pegas *squash & stretch* saat mendarat, ayunan syal/rambut (*spring lag*), kedipan mata, dan balon dialog ambient di atas kepala Alya.
- **Bentang Dunia Luas (3.5x Lebar Layar) Lintas 4 Zona**:
  1. **Zona 1 — Jalan Setapak Kaki Bukit**
  2. **Zona 2 — Pohon Ek Harapan & Bangku Kayu**
  3. **Zona 3 — Telaga Cermin Langit**
  4. **Zona 4 — Puncak Padang Bunga Putih**
- **Siklus Waktu Dinamis**: Atmosfer langit, awan kumulus, dan pencahayaan berevolusi dari **Siang Cerah** → **Golden Hour** → **Senja Lembayung Berbintang** → **Fajar Langit Harapan**.

### 3. Mekanik Gameplay Aktif & 3 Touch Mini-Games (`js/minigames.js` & `js/main.js`)
- **Eksplorasi Tas Kenangan (*World Hotspots*)**: Temukan 5 item tersembunyi di sepanjang 4 zona (*Termos Chamomile Berinisial, Buku Sketsa Bukit, Saputangan Bordir, Bunga Putih Kelopak Enam I & II*) untuk menambah energi **Fokus Lensa Hati (`✦`)** sekaligus membuka **opsi dialog rahasia**.
- **Lensa Kepekaan Tanpa Spoiler Gratis**: Pilihan dialog tidak lagi membocorkan jawaban benar; gunakan energi *Fokus Hati* untuk membaca kontradiksi bahasa tubuh *Dere* di balik kalimat tajam *Tsun*.
- **3 Momen Interaktif (*Micro-Gameplay*)**:
  1. *Menangkap Saputangan di Angin Bukit*
  2. *Merangkai Mahkota Bunga Putih* (langsung dikenakan Alya pada sprite dunia & potret SVG!)
  3. *Detak Keberanian — Genggam Tangan Alya*
- **Live SVG Portrait & Typewriter Lip-Sync**: Potret *half-body* Alya berkedip alami, menggerakkan bibir mengikuti ketikan suara dialog, serta mengenakan mahkota bunga putih buatan pemain.

### 4. Delapan Babak & 4 Multi-Ending Filosofi Friedrich Nietzsche (`js/narrative.js`)
1. **Ending I (Secret True Ending) — *Bintang yang Menari di Atas Bukit Bunga***
   - Syarat: `Kepekaan >= 80%` + merangkai **Mahkota Bunga Putih**.
   - Kutipan: *Thus Spoke Zarathustra* (Prolog, §5) — merangkul kekacauan batin (*Tsun* & *Dere*) hingga melahirkan bintang yang menari.
2. **Ending II (True Ending) — *Amor Fati: Mencintai Setiap Duri & Kelopak***
   - Syarat: `Kepekaan >= 72%`.
   - Kutipan: *Ecce Homo* (“Why I Am So Clever”, §10) — mencintai seluruh takdir perjalanan tanpa ingin mengubah satu duri pun darinya.
3. **Ending III (Sweet Tsundere Ending) — *Kembalinya yang Abadi di Bukit Angin***
   - Syarat: `Kepekaan 50% – 71%`.
   - Kutipan: *The Gay Science* (§341 — *Eternal Recurrence*) — kesediaan mengulangi ribuan perdebatan kecil dan pertemuan yang sama selamanya.
4. **Ending IV (Contemplative Ending) — *Sang Pengembara & Bayang Pegunungan Biru***
   - Syarat: `Kepekaan < 50%`.
   - Kutipan: *Human, All Too Human* (§638 — *Sang Pengembara*) — jarak dan kesunyian sebagai guru bagi mata batin yang lebih peka.

---

## Struktur Proyek

```text
Chronic-romantic/
├── index.html          # UI Portrait Mobile, Layar Judul, Kontrol Jempol & VN Stage
├── css/
│   └── styles.css      # Tata letak Portrait ergonomis, safe-area, glassmorphism & animasi
├── js/
│   ├── audio.js        # Web Audio API synthesizer (Musik Kontemplatif, Ceria & SFX Interaktif)
│   ├── world.js        # Engine 2.5D 4 Zona Scrolling, Kinematika 2-Sendi & Fisika Bunga
│   ├── minigames.js    # 3 Touch Mini-Games (Saputangan Angin, Mahkota Bunga, Detak Hati)
│   ├── narrative.js    # 8 Babak Cerita, Live SVG Portrait & 4 Ending Filosofi Nietzsche
│   └── main.js         # Game controller, Virtual Analog, Auto-Save, Lensa Fokus & Galeri
├── android/            # Proyek Android Capacitor (Portrait Locked + Haptic Vibration + Fullscreen)
└── scripts/
    └── build-web.js    # Sinkronisasi aset web ke www/ untuk bundling APK
```

## Membangun Android APK

```bash
npm install
npm run android:debug
# Output: android/app/build/outputs/apk/debug/app-debug.apk
```
