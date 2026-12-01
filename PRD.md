# Product Requirements Document (PRD)
# Mobile Web App Belajar Bahasa Jepang (0 → JLPT N3)

> **Tujuan Dokumen:** Menjadi *Single Source of Truth* untuk fitur, alur kurikulum, arsitektur pengalaman pengguna (UX), dan **Standar Desain Anti "AI Slop"** agar setiap layar, komponen, dan fitur yang dibangun ke depan tetap konsisten, bersih, dan nyaman dipakai di perangkat mobile.

---

## 1. Ringkasan Produk

* **Platform:** Mobile-First Web App (PWA) — dioptimalkan untuk layar sentuh potret (`360px–430px`), dapat di-install ke *Home Screen*, dan nyaman dioperasikan dengan satu tangan (*thumb-zone friendly*).
* **Target Pengguna:** Pemula total (nol pengetahuan huruf Jepang) hingga pembelajar tingkat menengah yang menargetkan kelulusan **JLPT N3**.
* **Proposisi Nilai Utama:**
  1. **Progresi Terkunci & Berbasis Misi:** Tidak langsung melempar ribuan materi; user naik level setelah menyelesaikan misi dan lulus ujian praktik nyata.
  2. **Praktik Aktif (Bukan Sekadar Pilihan Ganda):** Menulis langsung di *canvas*, membaca dengan bantuan audio presisi, bercerita interaktif, hingga *setoran hafalan*.
  3. **Desain Tenang & Fokus:** Bebas dari visual ramai khas *"AI slop"* sehingga aksara Jepang (Hiragana, Katakana, Kanji) selalu menjadi objek utama yang jelas terbaca.

---

## 2. Arsitektur Kurikulum & Alur Level (0 → N3)

User wajib membuat akun (atau mulai dengan progres tersimpan) dan masuk mulai dari **Level 1**. Kenaikan level hanya terbuka setelah lulus ujian gerbang (*gate exam*) di akhir tiap level.

### Level 1: Gerbang Kana (Hiragana & Katakana)
* **Misi Belajar:**
  * Pengenalan bertahap per baris (あいうえお, かきくけこ, dst.) untuk Hiragana lalu Katakana.
  * Latihan menulis terpandu (*guided tracing*) dengan animasi urutan goresan (*stroke order*).
* **Ujian Kelulusan Level 1 — Tes Tulis di Canvas:**
  * User diberikan soal suara/romaji, lalu menulis huruf Hiragana/Katakana di atas *canvas* tanpa contekan (*blind writing*).
  * **Validasi Teknis:** Memeriksa jumlah goresan, urutan goresan, dan arah goresan (berbasis dataset vektor seperti *KanjiVG*), bukan sekadar mencocokkan piksel gambar akhir agar penilaian adil dan tidak membuat frustrasi.

### Level 2: Lancar Membaca & Mendengar (Fluency Bridge)
* **Misi Belajar:**
  * Membaca gabungan kata, kata serapan Katakana, bunyi panjang (`ー`), konsonan ganda (`っ`), dan kalimat pendek.
  * **Wajib TTS / Audio Ganda (Jepang + Indonesia):**
    * Tombol putar audio normal (`1.0x`) dan lambat (`0.75x`).
    * Penjelasan/pengucapan arti dalam bahasa Indonesia.
    * *Toggle* bantuan baca: `Furigana` (On/Off) dan `Romaji` (On/Off, didorong mati di akhir Level 2).
  * **Catatan Teknis Audio:** Materi kurikulum inti menggunakan *pre-generated neural audio* agar intonasi/*pitch accent* bahasa Jepang akurat dan konsisten di semua HP; `Web Speech API` hanya digunakan sebagai cadangan (*fallback*).
* **Ujian Kelulusan Level 2:**
  * Kombinasi tes membaca cepat (memilih bacaan/makna kalimat tanpa romaji) dan tes *listening* dasar.

### Level 3: Kosakata Dasar, Cerita Interaktif & Setoran Hafalan
* **Flashcard Kosakata (Berbasis SRS):**
  * Menggunakan algoritma *Spaced Repetition System* (SM-2 atau FSRS) agar kata yang sulit muncul lebih sering dan kata yang sudah hafal dijadwalkan ulang otomatis.
* **Cerita Pendek Dwi-Bahasa + Animasi Interaktif:**
  * Cerita pendek bergambar/beranimasi ringan (format *vertical interactive comic*, menggunakan Lottie/Rive/SVG agar ringan di mobile).
  * Dialog tampil dalam Bahasa Jepang (dengan *toggle* terjemahan Bahasa Indonesia dan audio per dialog).
* **Setoran Hafalan (Active Recall Gate):**
  * Fitur verifikasi hafalan sebelum ujian level dengan dua mode yang bisa dipilih user:
    1. **Mode Suara (Voice Setoran):** User melafalkan kosakata/kalimat ke mikrofon (STT dengan *fuzzy matching* agar toleran terhadap aksen dan noise).
    2. **Mode Sunyi (Timed Recall):** User menyusun/mengetik arti atau kana tanpa petunjuk dalam batas waktu singkat (untuk penggunaan di tempat umum).
* **Ujian Kelulusan Level 3:**
  * **Tes Sambung Cerita Animasi:** User menonton/membaca kelanjutan adegan cerita animasi yang rumpang, lalu memilih kosakata/partikel yang paling tepat untuk melengkapi dan melanjutkan animasi cerita hingga tamat.

### Tier Lanjutan: Persiapan & Simulasi JLPT (N5 → N4 → N3)
Setelah lulus Level 1–3, peta belajar masuk ke 3 *Tier* besar dengan struktur seragam:
1. **Tier N5 (Fondasi):** ±800 kosakata, ±100 Kanji, tata bahasa dasar (partikel & konjugasi bentuk `ます`/`て`/`た`/`ない`), cerita berseri, *listening* dasar, dan **Simulasi Ujian JLPT N5**.
2. **Tier N4 (Menengah Awal):** ±1.500 kosakata, ±300 Kanji, ekspresi percakapan & bacaan pendek, dan **Simulasi Ujian JLPT N4**.
3. **Tier N3 (Menengah):** ±3.000+ kosakata, ±650 Kanji, bacaan artikel/berita pendek, *listening* kecepatan natural, dan **Simulasi Ujian JLPT N3**.

#### Strategi Kanji Efektif (N5–N3)
* **Pecah menjadi Radikal + Mnemonic Visual:** Jangan menghafal Kanji sebagai gambar acak.
* **Kontekstual lewat Kosakata (*Jukugo*):** Pelajari cara baca *Onyomi/Kunyomi* langsung melalui kata nyata, bukan tabel bacaan terpisah.
* **Keseimbangan Tulis vs Baca:** Latihan tulis *canvas* diwajibkan untuk Kanji dasar (N5), sedangkan untuk N4–N3 fokus pada pengenalan bentuk, radikal, dan pembacaan dalam kalimat agar progres user tidak macet.

#### Standar Simulasi Ujian JLPT (N5, N4, N3)
* Dibagi menjadi 3 sesi sesuai format resmi dengan *countdown timer* dan bobot penilaian terpisah:
  1. **Mojigoi** (Kosakata & Kanji)
  2. **Bunpou & Dokkai** (Tata Bahasa & Pemahaman Bacaan)
  3. **Choukai** (Mendengar — audio hanya diputar 1x per soal di mode simulasi resmi)
* Setelah selesai, tampilkan **Laporan Evaluasi Kelemahan** (misalnya: *"Lemah di Partikel & Choukai, disarankan ulangi Flashcard Bab 4"*).

### Modul Tambahan: Video Shadowing (YouTube Transkrip & Terjemahan Sinkron)
* **Alur Pengguna:** Pengguna menyalin link video YouTube (MVP: mendukung video yang memiliki *CC/subtitle* Bahasa Jepang manual maupun *auto-generated*), menempelkannya di halaman **Tonton**, lalu sistem otomatis memuat transkrip Bahasa Jepang beserta terjemahan Bahasa Indonesia.
* **Sinkronisasi Interaktif:**
  * Memutar video lewat *YouTube IFrame Player API* dengan kontrol kecepatan (`0.75x`, `1.0x`).
  * Baris transkrip yang sedang diucapkan otomatis ter-*highlight* dan mengikuti berjalannya video (*auto-scroll*).
  * Ketuk baris transkrip mana saja untuk langsung melompat (*seek*) ke detik tersebut.
* **Standar Layout Potret & Landscape (Anti AI Slop):**
  * **Mode Potret:** Video `16:9` menempel di bagian atas; area di bawahnya khusus daftar transkrip yang dapat digulir (*scrollable*) dengan *toggle* terjemahan Indonesia.
  * **Mode Landscape:** Video tidak dibuat *full-frame*; layar dibagi dua dengan video di sisi kiri (~60–65%) dan panel transkrip sinkron (Jepang + arti Indonesia) di sisi kanan (~35–40%).

---

## 3. Sistem Gamifikasi Bermakna

* **Daily Challenge:** Misi harian berdurasi 5–10 menit (contoh: *Tulis 5 Kanji*, *Selesaikan 15 Flashcard SRS*, *1 Mini Cerita*).
* **Progression Lock:** Membuka bab/level berikutnya terasa seperti menaklukkan *boss stage* (Ujian Canvas / Setoran / Simulasi).
* **Streak & Mastery Meter:** Mengukur penguasaan nyata per level (Persentase Kana, Jumlah Kosakata Matang di SRS, Jumlah Kanji dikuasai), bukan sekadar poin XP kosong.

---

## 4. Standar Desain & Style Anti "AI Slop"

> **Aturan Emas:** Setiap komponen UI yang dibuat untuk aplikasi ini **WAJIB** mematuhi spesifikasi di bawah ini. Jika ada desain yang melanggar aturan larangan, desain tersebut harus disederhanakan sebelum diimplementasikan.

### 4.1 Filosofi Visual: *Japanese Stationery & Editorial Minimalism*
* Terinspirasi dari buku tulis kotak Jepang (*Genkouyoushi*), kertas *washi*, dan desain editorial modern: **hangat, bersih, presisi, kontras tinggi, dan lega**.
* Prioritas tertinggi di setiap layar adalah **keterbacaan aksara Jepang** dan **kejelasan objek utama**.

### 4.2 Daftar Larangan Keras ("Anti AI Slop Rules")
1. **DILARANG Gradasi Neon / Cyber:** Tidak boleh memakai background gradasi ungu-biru-cyan, tombol pelangi, atau efek *glow* bercahaya.
2. **DILARANG Glassmorphism Berlebihan:** Hindari panel blur transparan bertumpuk-tumpuk yang menurunkan kontras teks.
3. **DILARANG "Card di dalam Card":** Jangan membungkus kotak dengan kotak berbayang lagi di dalamnya. Gunakan **ruang kosong (*whitespace*)** atau **garis pemisah tipis `1px`** untuk memisahkan elemen.
4. **DILARANG Shadow Tebal:** Gunakan permukaan datar (*flat surfaces*) dengan perbedaan warna latar yang halus; jika butuh elevasi (seperti modal atau kartu flashcard), gunakan border `1px` dan shadow sangat tipis.
5. **DILARANG Polusi Badge & Metrik di Layar Latihan:** Chip XP, streak, level, kategori N5/N4/N3, dan ikon api **hanya boleh tampil di layar Home/Profil**, dilarang keras muncul di dalam layar latihan atau ujian.
6. **DILARANG Teks Menumpuk di Atas Gambar/Animasi:** Pada cerita interaktif, pisahkan panggung visual di atas dan teks dialog di bawah.
7. **DILARANG Animasi Dekoratif Konstan:** Tidak boleh ada elemen yang memantul, berdenyut, atau mengambang terus-menerus saat user sedang membaca atau menulis. Animasi hanya digunakan untuk **umpan balik aksi** (benar/salah, flip kartu, transisi langkah, dan panggung cerita).

### 4.3 Design Tokens (Konstanta Gaya)

#### A. Palet Warna (Aturan 60-30-10)
| Peran Warna | Light Mode (*Washi Paper* — Default) | Dark Mode (*Sumi Ink*) | Penggunaan |
| :--- | :--- | :--- | :--- |
| **60% Canvas / Background** | `#FAF8F5` | `#151517` | Latar belakang utama seluruh aplikasi |
| **30% Surface Sekunder** | `#F1EDE4` | `#1F1F24` | Kontainer opsi, tab non-aktif, bingkai sekunder |
| **Elevated Surface** | `#FFFFFF` | `#27272D` | Flashcard utama, area tulis Canvas, modal |
| **Border / Divider** | `#E5DFD3` | `#32323A` | Garis tepi `1px` pengganti shadow |
| **Text Primary** | `#1C1917` | `#F4F4F5` | Huruf Jepang, judul, teks utama |
| **Text Muted** | `#78716C` | `#A1A1AA` | Terjemahan Indonesia, romaji, label bantuan |
| **10% Accent Utama (*Ai-iro*)** | `#2B4C7E` | `#5E8CEB` | Tombol CTA utama, progress bar aktif, status terpilih |
| **Accent Hover/Active** | `#1E375D` | `#4A78D6` | State ditekan (*pressed*) |
| **Semantic: Success** | `#2E7D32` (Bg: `#EAF4EA`) | `#4ADE80` (Bg: `#182E20`) | Feedback jawaban benar / lulus |
| **Semantic: Error** | `#C62828` (Bg: `#FCECEC`) | `#F87171` (Bg: `#331B1D`) | Feedback jawaban salah / gagal |
| **Semantic: Warning** | `#B45309` (Bg: `#FEF3C7`) | `#FBBF24` (Bg: `#332814`) | Peringatan streak, hint, waktu hampir habis |

#### B. Tipografi
* **Font Aksara Jepang:** `'Noto Sans JP'`, `'Zen Kaku Gothic New'`, sans-serif.
* **Font UI & Bahasa Indonesia:** `'Plus Jakarta Sans'`, `'Inter'`, sans-serif.
* **Skala Ukuran & Keterbacaan:**
  * **Karakter Fokus Tunggal** (Level 1 Kana / Kanji Card): `56px–72px`, weight `500–700`, line-height `1.2`.
  * **Kata / Kalimat Bacaan Jepang** (Level 2, Cerita, Soal): `22px–26px`, weight `500`, `line-height: 1.75` (wajib lega agar *furigana* tidak bertabrakan).
  * **Furigana (`<rt>`):** `11px–12px`, warna `Text Muted`.
  * **Arti Indonesia / Instruksi:** `14px–16px`, weight `400–500`, warna `Text Muted`.
  * **Tombol CTA:** `16px`, weight `600`.
  * **Label Kecil / Metadata:** `12px–13px`, weight `500`.

#### C. Spasi, Ukuran Sentuh & Radius
* **Container Mobile:** `max-width: 430px` (tengah otomatis jika dibuka di desktop, full-width di mobile).
* **Padding Horizontal Halaman:** `20px` konsisten kiri & kanan.
* **Touch Target Minimum:** Semua tombol dan opsi yang dapat diketuk minimal tinggi `48px–52px` (`min-height: 48px`).
* **Jarak Antar Opsi Interaktif:** Minimal `12px`.
* **Border Radius:**
  * Tombol, input, kotak opsi: `12px`
  * Flashcard, canvas menulis, kartu utama: `16px`
  * Badge/pill kecil (hanya di Home): `9999px`

---

## 5. Blueprint Layout Per Layar (Aturan *"One Screen, One Focal Object"*)

### 5.1 Pemisahan Mode Aplikasi
1. **Mode Jelajah (Home, Peta Level, Video Shadowing, Daftar Flashcard, Profil):**
   * Menampilkan *Bottom Navigation Bar* (maksimal 4 tab: `Belajar`, `Tonton`, `Flashcard`, `Profil`; akses Pusat Ujian tersedia langsung dari kartu level dan halaman `Belajar`).
   * Ringkasan progres (Streak, Tier saat ini, Shortcut lanjut belajar) ditampilkan maksimal dalam 1 kartu hero di bagian atas tanpa *clutter*.
2. **Mode Fokus (Semua Layar Latihan, Setoran, & Ujian):**
   * **Bottom Navigation Bar WAJIB DISEMBUNYIKAN.**
   * Hanya memiliki **3 Zona Vertikal**:
     * **Top Bar (`56px`):** Tombol tutup `×` di kiri, *progress bar* tipis (`4px–6px`) di tengah, counter soal (`3/10`) atau timer ujian di kanan.
     * **Center Stage (`flex: 1`, 60–70% layar):** Hanya berisi **1 objek utama** di tengah dengan ruang kosong lega di sekelilingnya.
     * **Bottom Thumb Zone (1/3 bawah layar):** Area tombol aksi utama (`Cek Jawaban`, `Lanjut`, `Rekam`, atau grid opsi pilihan).

### 5.2 Spesifikasi Layar Fitur Utama
* **Layar Level 1 — Canvas Menulis:**
  * **Objek Utama:** Kotak canvas persegi ukuran `78%–85%` lebar layar (maks `320px × 320px`), background `#FFFFFF` (Light) / `#27272D` (Dark), border `1px`, dan garis bantu silang putus-putus tipis gaya *Genkouyoushi*.
  * **Kontrol Canvas:** 3 tombol ikon minimalis (`Undo`, `Hapus`, `Hint Goresan`) tepat di bawah canvas—bukan tombol besar warna-warni.
  * **Prompt Soal:** Di atas canvas, cukup 1 teks singkat instruksi + tombol audio kecil jika ujian berbasis suara.
* **Layar Level 2 & Flashcard — Bacaan & *Progressive Disclosure*:**
  * **Bagian Depan Kartu:** Hanya menampilkan teks Jepang besar di tengah + tombol Audio (`Play 1.0x` dan `0.75x`) tepat di bawahnya.
  * **Bagian Belakang (setelah tap/flip):** Muncul arti Bahasa Indonesia, pemecahan Kanji/radikal, dan 1 contoh kalimat pendek. Tidak boleh menjejal semua data sekaligus sebelum kartu dibuka.
  * **Aksi SRS di Thumb Zone:** 3–4 tombol jelas (`Lupa`, `Sulit`, `Ingat`, `Mudah`) dengan estimasi interval waktu kecil di bawah labelnya (`10m`, `1h`, `4h`).
* **Layar Level 3 — Cerita Pendek & Sambung Animasi:**
  * **40% Atas (Panggung Visual):** Area ilustrasi/animasi karakter dengan sudut `16px`, bersih tanpa teks overlay.
  * **30% Tengah (Kotak Dialog):** Teks dialog Jepang yang sedang aktif + tombol *Play Audio* + tombol kecil `Lihat Arti (ID)` (*toggle* tersembunyi secara default agar user berlatih membaca dulu).
  * **30% Bawah (Thumb Zone):** Saat masuk tantangan sambung cerita, slot rumpang ditandai garis bawah tegas di dialog dan pilihan kata (`2x2 grid` atau `list` berjarak `12px`) diletakkan tepat di area jempol bawah.

---

## 6. Rekomendasi Arsitektur Teknis & Tahapan Build

### Stack yang Direkomendasikan
* **Frontend:** Next.js (App Router) / React + TypeScript + Tailwind CSS (konfigurasi token warna & font sesuai Bagian 4.3 di `tailwind.config` / CSS variables).
* **PWA & Mobile UX:** `manifest.json`, `viewport` terkunci rapi (`user-scalable=no` dihindari demi aksesibilitas, gunakan `touch-action: none` khusus di elemen `<canvas>` agar layar tidak ikut *scroll* saat menulis huruf).
* **Animasi & Canvas:** HTML5 `<canvas>` + data goresan *KanjiVG* (Level 1 & Kanji), `Framer Motion` (transisi layar/kartu), `Lottie` atau `Rive` (animasi cerita Level 3).
* **Backend & Data:** Supabase / PostgreSQL (Auth, progres level, jadwal review SRS, log hasil simulasi ujian, storage audio).

### Roadmap Implementasi Bertahap
* **Fase 1 — MVP & Kunci Desain (Level 1–3):**
  * Setup Design System tokens (warna, tipografi, layout wrapper mobile `430px`, komponen Mode Fokus).
  * Implementasi Level 1 (Kana + Canvas + validasi goresan).
  * Implementasi Level 2 (Latihan baca + audio player 0.75x/1.0x + toggle furigana).
  * Implementasi Level 3 (Flashcard SRS + 1 cerita animasi interaktif + mekanisme Setoran Hafalan + ujian sambung cerita).
* **Fase 2 — Tier N5 & Simulasi JLPT N5:**
  * Modul Kanji (radikal + mnemonic), modul tata bahasa N5, dan mesin Simulasi Ujian bertimer.
* **Fase 3 — Ekspansi N4 & N3:**
  * Penambahan bank data kosakata, kanji, bacaan panjang, *listening* cepat, serta Simulasi JLPT N4 dan N3.

---

## 7. Checklist Verifikasi Konsistensi (Untuk Setiap Fitur Baru)
Sebelum menyelesaikan setiap halaman atau komponen baru, verifikasi poin berikut:
- [ ] Apakah objek utama (huruf, canvas, atau adegan) langsung terlihat dalam 1 detik tanpa distraksi?
- [ ] Apakah warna mematuhi palet `60-30-10` dan bebas dari gradasi neon / shadow berat / *card inside card*?
- [ ] Apakah layar latihan menyembunyikan *bottom navbar* dan badge metrik dashboard?
- [ ] Apakah semua tombol interaktif utama berada di *thumb zone* bawah dengan tinggi minimal `48px`?
- [ ] Apakah teks Jepang memiliki kontras tinggi dan `line-height` cukup untuk *furigana*?
- [ ] Apakah elemen `<canvas>` sudah memakai `touch-action: none` agar halaman tidak bergeser saat user menulis di HP?
