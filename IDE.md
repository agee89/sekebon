Berikut adalah dokumen **FINAL IDE.md** yang disusun berdasarkan diskusi discovery mendalam yang telah dilakukan. Dokumen ini bertindak sebagai *Source of Truth* untuk pengembangan proyek "Sekebon".

---

# IDE.md: SEKEBON

## 1. RINGKASAN APLIKASI
**Sekebon** adalah platform media sosial berbasis teks yang mengintegrasikan pengujian kecerdasan (IQ) sebagai gerbang utama (gating mechanism) interaksi.

Visi utamanya adalah menciptakan ekosistem diskusi yang transparan secara intelektual. Tidak seperti media sosial konvensional, setiap pengguna di Sekebon memiliki skor "poin" (IQ) yang didapatkan melalui tes wajib saat *onboarding*. Skor ini berfungsi sebagai konteks identitas saat berinteraksi, namun bersifat dinamis dan dapat ditingkatkan, menjadikan aplikasi ini juga sebagai alat motivasi pengembangan diri (self-improvement).

## 2. MASALAH YANG DISELESAIKAN
Aplikasi ini hadir untuk mengatasi keresahan utama dalam interaksi digital saat ini:
*   **Kekurangan Konteks Intelektual:** Sulitnya memahami pola pikir lawan bicara di media sosial biasa karena tidak adanya indikator kapasitas kognitif.
*   **Kualitas Diskusi Rendah:** Maraknya "debat kusir" (debat tanpa ujung) yang terjadi akibat kesenjangan logika dan pemahaman antar pengguna.
*   **Kebutuhan Filter Komunitas:** Pengguna mencari lingkungan yang lebih terfilter dan berkualitas dibandingkan media sosial arus utama (mainstream).
*   **Kurangnya Motivasi Kognitif:** Belum adanya media sosial yang secara gamifikasi mendorong penggunanya untuk terus meningkatkan kecerdasan.

## 3. TARGET USER
**Profil Utama:** Masyarakat Umum (General Public).
*   **Karakteristik:** Individu yang percaya bahwa IQ adalah aspek penting, memiliki keinginan untuk belajar, berbagi pengetahuan, dan meningkatkan kapasitas diri.
*   **Batasan:** Tidak ada batasan usia spesifik atau profesi. Terbuka untuk semua kalangan yang bersedia mengikuti tes.
*   **Mentalitas:** *Growth Mindset* (skor IQ dianggap sebagai poin dinamis yang bisa berubah, bukan label permanen yang kaku).

## 4. KONTEKS PENGGUNAAN
*   **Frekuensi:** Aplikasi harian (*Daily Active Usage*).
*   **Aktivitas:** Digunakan di waktu luang untuk membaca opini, berbagi wawasan, atau berdiskusi topik serius.
*   **Platform Fokus:**
    *   **Development Phase:** Prioritas pada **Web App** (Desktop & Mobile Browser).
    *   **Usage Context:** Dioptimalkan untuk pengalaman *mobile* yang cepat dan ringan.

## 5. FITUR INTI (MVP SCOPE)
Fitur-fitur berikut **WAJIB** ada pada peluncuran versi pertama (Minimum Viable Product):

1.  **Sistem Registrasi & Akun:** Pendaftaran standar.
2.  **Mandatory Onboarding IQ Test:** Modul tes IQ yang tidak bisa dilewati (skip) saat pertama kali mendaftar.
3.  **User Profile with Dynamic Score:** Menampilkan bio dan skor IQ (poin) pengguna.
4.  **Main Feed (Twitter-like):** Aliran konten teks untuk status, opini, dan sharing pengetahuan.
5.  **Threaded Discussion (Reddit-like):** Sistem komentar bercabang untuk diskusi mendalam.
6.  **Interaksi Dasar:** Fitur *Like* dan *Reply*.
7.  **Sistem Tes Ulang (Retest):** Mekanisme untuk mengambil tes kembali guna memperbarui skor.
8.  **Privacy Toggle:** Opsi bagi user untuk menyembunyikan skor IQ mereka dari publik.

## 6. USER FLOW UTAMA
Perjalanan pengguna dari pengunjung hingga menjadi member aktif:

1.  **Landing Page:** User mengakses web dan klik "Daftar".
2.  **Data Entry:** User mengisi email, password, dan username.
3.  **The Gate (Tes IQ):** User masuk ke halaman tes. **Sistem terkunci:** User tidak dapat mengakses menu lain atau feed sebelum tes ini diselesaikan.
4.  **Scoring & Result:** Sistem menghitung skor, menampilkan hasil, dan menyimpannya ke profil.
5.  **Profile Setup:** User melengkapi foto dan bio singkat.
6.  **Feed Access:** User berhasil masuk ke halaman utama (Home) dan mulai berinteraksi.

## 7. WEBSITE UI/UX REFERENCES
Desain antarmuka merupakan *hybrid* dari platform-platform berikut:

*   **Layout Utama (Twitter/X Style):**
    *   Struktur 3 kolom yang bersih (Navigasi Kiri, Feed Tengah, Info Kanan).
    *   Fokus pada kecepatan baca dan scroll.
*   **Sistem Diskusi (Reddit Style):**
    *   Menggunakan *nested comments* (komentar bersarang) untuk memfasilitasi diskusi yang terstruktur dan mendalam, bukan sekadar balasan linear.
*   **Modul Tes IQ (International-iq-test.com Style):**
    *   **Focus Mode:** Satu pertanyaan per halaman layar.
    *   **Visual:** Minimalis, bersih, dengan *progress bar* yang jelas di bagian atas.
    *   **Format:** Pilihan ganda berbasis pola gambar/logika.

## 8. EKSPEKTASI UX & FEEL
*   **Tone:** Modern, Profesional, Cerdas, namun tetap kasual (seperti Twitter/X).
*   **Color Palette:** Mengadopsi skema warna Twitter (Dominasi Biru, Putih, dan Abu-abu). Mendukung *Dark Mode*.
*   **Performance:** Sangat ringan (*lightweight*), cepat, dan *text-focused*. Minim animasi yang tidak perlu.

## 9. BATASAN & ATURAN KHUSUS
*   **Cooldown Tes Ulang:** Pengguna hanya diizinkan melakukan tes IQ ulang setiap **6 bulan sekali**.
*   **Privasi Skor:** Skor IQ *default*-nya terlihat, namun pengguna memiliki hak penuh untuk menyembunyikannya (hidden) di pengaturan profil.
*   **Moderasi:** Pada fase MVP, belum ada moderasi konten ketat (Freedom of Speech), bergantung pada fitur *report* dasar jika ada spam.

## 10. DEFINISI SUKSES
Keberhasilan proyek MVP diukur berdasarkan:
1.  **Completion Rate:** Persentase user yang mendaftar DAN berhasil menyelesaikan tes IQ onboarding.
2.  **Engagement:** Tingkat keaktifan diskusi (jumlah posting dan komentar per user).
3.  **User Feedback:** Respons positif mengenai relevansi skor IQ dengan kualitas interaksi yang terjadi.

## 11. HAL YANG MASIH BELUM PASTI
Area yang memerlukan riset dan keputusan teknis lebih lanjut:
*   **Bank Soal (Content):** Sumber materi soal tes IQ yang valid dan terstandarisasi belum ditentukan secara spesifik.
*   **Mekanisme Anti-Curang (Technical):**
    *   Implementasi *timer* otomatis per soal.
    *   Pencegahan *copy-paste* atau *inspect element*.
    *   Deteksi fokus browser (mencegah user membuka tab lain untuk mencari jawaban).

## 12. CATATAN TAMBAHAN
**Strategi Monetisasi (Future Plan):**
*   **Iklan:** *Display ads* yang relevan (edukasi, buku, tech).
*   **Premium Report:** Analisis mendalam tentang kekuatan otak user (misal: Logika vs Spasial).
*   **Sertifikat Digital:** Sertifikat hasil tes terverifikasi yang bisa dibagikan (misal: ke LinkedIn).
*   **Brain Training:** Langganan fitur latihan soal harian.

**Ide Fitur Masa Depan (Roadmap):**
*   **Gated Communities:** Grup eksklusif berdasarkan rentang IQ (misal: "Club 120+").
*   **Brain Duel:** Mode kompetisi 1vs1 *real-time* untuk adu logika.
*   **AI Fact-Checker:** Bot otomatis untuk memverifikasi klaim fakta dalam diskusi.

---
*Dokumen ini diterbitkan oleh IDE Builder Pro Discovery Suite sebagai Source of Truth proyek.*