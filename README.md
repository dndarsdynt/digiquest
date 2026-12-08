# DigiQuest — Be Smart, Be Safe!

Game edukasi keamanan digital, pencegahan cyberbullying, dan anti-hoaks & etika digital untuk siswa kelas 6 SD.
React + Vite, Tailwind CSS, React Router, Framer Motion, Lucide, PWA (dukungan offline penuh), dan Vitest. Tanpa backend; progres disimpan di LocalStorage perangkat.

## Menjalankan
```
npm install
npm run dev      # pengembangan
npm test         # jalankan pengujian otomatis
npm run build    # produksi (hasil di dist/)
```

## Struktur penting
- `src/data/securityCases.js`, `cyberbullyingCases.js`, `digitalEthicsCases.js` — materi 30 kasus di 3 dunia (cerita, visual, Mode Selidiki, latihan praktik, pilihan, kunci, pembahasan).
- `src/data/badges.js` — 9 badge dan syarat mendapatkannya.
- `src/data/glossary.js` — Kamus Mini Digital (`/kamus`).
- `src/data/evaluationQuestions.js` — soal Pre-Test dan Post-Test (`/evaluasi`).
- `src/data/helpTopics.js` — isi halaman bantuan (`/bantuan`).
- `src/components/simulation/` — Chat, SocialPost, GameChat, SecurityAlert, GameProfile, WifiList, Permission, NewsArticle, PrivacyToggle + `SimulationRenderer`.
- `src/components/quiz/InteractiveChallenge.jsx` — latihan praktik interaktif (buat password kuat, atur privasi, cek fakta).
- `src/components/progress/CertificateModal.jsx` — Sertifikat Digital yang bisa diunduh sebagai PNG atau dicetak.
- `src/utils/xp.js` — aturan bintang dan XP. `src/hooks/useProgress.js` — multi-slot profil lokal anonim + ekspor/impor progres.
- `src/pages/TeacherGuide.jsx` — Panduan Guru & Orang Tua (`/panduan-guru`).
- `/desain` — galeri komponen (aktif hanya pada mode pengembangan `DEV`).

## Fitur interaktif
- **Mode Selidiki:** sebelum menjawab, anak menyentuh bagian layar ponsel yang mencurigakan dan langsung dapat reaksi. Menemukan semua tanda bahaya dengan paling banyak 2 salah sentuh memberi Bonus Detektif +5 XP (sekali per misi).
- **Latihan Praktik:** misi tertentu menyertakan latihan interaktif seperti menyusun password kuat, mengatur sakelar privasi aman, dan memilih langkah cek fakta.
- **Efek suara & musik latar:** dibuat dengan Web Audio di `src/utils/sound.js` (tanpa file audio). Tombol musik latar dan bisu efek suara ada di bar atas dan pilihannya tersimpan. Nada "salah" sengaja lembut.
- **Dukungan Offline (PWA):** font Nunito dibundel lokal dan aset aplikasi dicache oleh Service Worker.

## Privasi
Tidak ada nama lengkap, nomor HP, alamat, atau data pribadi yang diminta atau disimpan. Slot pemain menggunakan label/kode anonim, dan data XP, misi selesai, badge, serta hasil evaluasi tersimpan hanya di perangkat.
