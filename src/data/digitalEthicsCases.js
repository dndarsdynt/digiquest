import { opts } from './caseHelpers.js'

// Materi Dunia C — Anti-Hoaks & Etika Digital (10 kasus).
// difficulty: 1 = Mudah (1–3), 2 = Sedang (4–6), 3 = Sulit (7–10)
export const digitalEthicsCases = [
  {
    id: 'eth-01', category: 'ethics', title: 'Berita Viral Libur Sekolah', difficulty: 1, xp: 10,
    story: 'Di grup chat keluarga, beredar kabar dari situs yang tidak jelas bahwa besok seluruh sekolah di Indonesia diliburkan selama seminggu karena "awan beracun". Pesannya meminta agar berita langsung diteruskan ke semua grup.',
    visual: {
      type: 'news',
      props: {
        site: 'kabar-heboh-cepat.example',
        author: 'Anonim',
        date: 'Tanpa tanggal jelas',
        headline: 'GEGER!! Besok Semua Sekolah Libur 7 Hari Karena Awan Beracun!!',
        body: 'Sebuah fenomena aneh akan datang besok pagi. Semua siswa dilarang keluar rumah dan sekolah diliburkan mendadak tanpa surat resmi.',
        shareNote: 'SEBARKAN KE 10 GRUP SEKARANG JUGA AGAR TIDAK KETINGGALAN!',
      },
    },
    investigate: {
      prompt: 'Sentuh bagian berita yang menandakan ini mungkin hoaks.',
      danger: {
        source: 'Alamat situsnya mencurigakan dan penulisnya anonim, bukan media atau dinas resmi.',
        headline: 'Judul memakai huruf kapital semua dan tanda seru berlebihan untuk memancing panik (clickbait).',
        date: 'Berita asli selalu mencantumkan tanggal terbit yang jelas.',
        note: 'Desakan "sebarkan sekarang juga" adalah ciri khas pesan hoaks.',
      },
      ok: { body: 'Isi berita perlu dicek ulang ke sumber resmi seperti pengumuman sekolah.' },
    },
    challenge: {
      type: 'checklist',
      prompt: 'Pilih 3 langkah Cek Fakta yang benar sebelum percaya pada berita viral:',
      items: [
        { id: 'a', text: 'Periksa sumber situs dan apakah penulisnya resmi', correct: true },
        { id: 'b', text: 'Langsung teruskan ke grup kelas supaya teman tahu duluan', correct: false },
        { id: 'c', text: 'Cek kebenaran berita ke situs resmi sekolah atau dinas', correct: true },
        { id: 'd', text: 'Tanyakan kepada orang tua atau guru sebelum mempercayainya', correct: true },
      ],
    },
    question: 'Apa yang sebaiknya kamu lakukan saat melihat berita seperti itu?',
    options: opts([
      'Langsung meneruskannya ke grup kelas agar semua siap libur.',
      'Percaya saja karena sudah banyak yang membagikan.',
      'Tidak langsung menyebarkan, memeriksa ke sumber resmi atau bertanya pada orang tua/guru.',
      'Menyimpan gambarnya lalu mengunggah ke media sosial.',
    ]),
    correctOptionId: 'c',
    explanation: 'Berita resmi tentang libur sekolah selalu diumumkan oleh pihak sekolah atau dinas terkait, bukan dari situs anonim yang memaksa kita menyebarkan pesan.',
    lesson: 'Jangan asal meneruskan berita viral. Cek sumber, tanggal, dan tanyakan pada orang tua atau guru.',
  },
  {
    id: 'eth-02', category: 'ethics', title: 'Judul Heboh Mengklik Tautan', difficulty: 1, xp: 10,
    story: 'Saat mencari video pelajaran IPA, Mira melihat unggahan berjudul "RAHASIA NILAI 100 TANPA BELAJAR! KLIK SEKARANG!" dengan komentar yang membingungkan.',
    visual: {
      type: 'social',
      props: {
        post: { author: 'InfoKilat_99', note: 'Tautan promosi', time: '20 menit yang lalu', text: 'RAHASIA NILAI 100 TANPA BELAJAR!! Cukup klik link di profil kami sekarang!!', likes: 999 },
        comments: [
          { author: 'Budi', time: '10 mnt', text: 'Isinya cuma iklan aneh, bukan cara belajar.' },
          { author: 'Sari', time: '5 mnt', text: 'Hati-hati clickbait!' },
        ],
      },
    },
    investigate: {
      prompt: 'Sentuh bagian yang menunjukkan jebakan clickbait.',
      danger: {
        note: 'Unggahan berisi tautan promosi yang tidak jelas tujuannya.',
        post: 'Janji yang tidak masuk akal ("nilai 100 tanpa belajar") dipakai sebagai umpan klik.',
      },
      ok: {
        c0: 'Budi mengingatkan bahwa isinya hanya iklan.',
        c1: 'Sari membantu mengingatkan soal clickbait.',
        likes: 'Jumlah suka bisa dibuat terlihat tinggi agar orang tertarik.',
      },
    },
    challenge: {
      type: 'classify',
      title: 'Latihan Praktik: Pilah Judul Asli vs Clickbait',
      prompt: 'Tentukan mana judul sumber belajar yang wajar dan mana judul jebakan clickbait:',
      labels: ['Wajar', 'Clickbait'],
      items: [
        { id: 'j1', text: 'RAHASIA NILAI 100 TANPA BELAJAR!! KLIK SEKARANG!!', safe: false, hint: 'Menjanjikan hasil mustahil secara berlebihan adalah ciri clickbait.' },
        { id: 'j2', text: 'Rangkuman Materi Siklus Air Kelas 6 SD dan Contoh Soal', safe: true, hint: 'Judul jelas dan sesuai isi pelajaran.' },
        { id: 'j3', text: 'KAMU TIDAK AKAN PERCAYA APA YANG TERJADI DI HALAMAN 3!!', safe: false, hint: 'Memancing rasa penasaran berlebihan tanpa memberi informasi jelas.' },
      ],
    },
    question: 'Apa yang dimaksud dengan clickbait dan apa sikap terbaik Mira?',
    options: opts([
      'Mengklik tautannya karena siapa tahu benar.',
      'Menghindari judul umpan yang berlebihan dan mencari materi belajar dari sumber tepercaya.',
      'Membagikan tautan itu ke grup belajar kelas.',
      'Meninggalkan kolom komentar dengan kata-kata kasar.',
    ]),
    correctOptionId: 'b',
    explanation: 'Clickbait adalah judul sensasional yang dibuat agar orang mengeklik tautan. Isinya sering kali iklan, berita bohong, atau bahkan tautan berbahaya.',
    lesson: 'Waspadai judul yang terlalu berlebihan atau menjanjikan hal instan.',
  },
  {
    id: 'eth-03', category: 'ethics', title: 'Mengakui Karya Gambar Teman', difficulty: 1, xp: 10,
    story: 'Farhan melihat gambar komik keren buatan temannya, Lutfi, di media sosial. Farhan ingin mengunggah ulang gambar itu di akunnya sendiri tanpa menyebutkan nama Lutfi.',
    visual: {
      type: 'social',
      props: {
        post: { author: 'Lutfi_Art', time: '3 jam yang lalu', text: 'Komik pendek baruku! Gambar sendiri selama 2 hari.', image: 'drawing', likes: 34 },
        comments: [
          { author: 'Rani', time: '2 jam', text: 'Keren banget komiknya, Lutfi!' },
          { author: 'Farhan', time: '1 jam', text: 'Aku simpan ya, mau aku posting ulang pakai namaku.' },
        ],
      },
    },
    investigate: {
      prompt: 'Sentuh bagian yang melanggar etika menghargai karya.',
      danger: {
        c1: 'Mengambil karya orang lain tanpa izin lalu mengakuinya sebagai karya sendiri tidak jujur.',
      },
      ok: {
        author: 'Lutfi adalah pembuat asli gambarnya.',
        post: 'Lutfi membagikan karyanya dengan bangga.',
        image: 'Karya gambar asli buatan Lutfi.',
        c0: 'Pujian yang sopan dan menghargai pembuat karya.',
      },
    },
    challenge: {
      type: 'order',
      prompt: 'Urutkan 3 langkah beretika jika ingin membagikan ulang komik buatan Lutfi:',
      steps: [
        { id: 'k2', text: 'Tunggu sampai Lutfi memberi izin terlebih dahulu', order: 2 },
        { id: 'k3', text: 'Unggah sambil tetap menuliskan nama Lutfi sebagai pembuat asli', order: 3 },
        { id: 'k1', text: 'Hubungi Lutfi untuk meminta izin membagikan ulang karyanya', order: 1 },
      ],
    },
    question: 'Bagaimana sikap yang baik jika menyukai karya teman di internet?',
    options: opts([
      'Mengunduh dan mengunggah ulang seolah karya sendiri.',
      'Menghapus nama pembuatnya agar terlihat rapi.',
      'Meminta izin terlebih dahulu dan tetap mencantumkan nama pembuat aslinya.',
      'Menjual gambar tersebut tanpa memberi tahu Lutfi.',
    ]),
    correctOptionId: 'c',
    explanation: 'Karya orang lain dilindungi oleh etika dan hak cipta. Meminta izin dan menyebut nama pembuat aslinya adalah bentuk penghargaan dan kejujuran digital.',
    lesson: 'Hargai karya orang lain di internet: jangan mengambil tanpa izin atau mengakuinya sebagai milik sendiri.',
  },
  {
    id: 'eth-04', category: 'ethics', title: 'Jejak Digital Sebelum Memposting', difficulty: 2, xp: 15,
    story: 'Karena kesal kalah lomba antarsekolah, Yoga menulis status bernada marah yang mengejek juri di media sosial. Ia berpikir nanti statusnya tinggal dihapus saja.',
    visual: {
      type: 'social',
      props: {
        post: { author: 'Yoga_6B', time: 'Baru saja', text: 'Jurinya curang semua!! Lomba tidak adil, dasar panitia payah!!', likes: 1 },
        comments: [
          { author: 'Nadia', time: '1 mnt', text: 'Yog, jangan ditulis di publik, nanti bisa di-screenshot orang!' },
        ],
      },
    },
    investigate: {
      prompt: 'Sentuh bagian yang bisa meninggalkan jejak digital buruk.',
      danger: {
        post: 'Ucapan kasar di internet bisa di-screenshot dan tersimpan lama meski sudah dihapus.',
      },
      ok: {
        author: 'Akun Yoga sendiri.',
        c0: 'Nadia memberi nasihat yang baik untuk mencegah penyesalan.',
      },
    },
    question: 'Mengapa kita perlu berpikir sebelum memposting sesuatu di internet?',
    options: opts([
      'Karena postingan yang dihapus pasti langsung hilang dari seluruh dunia.',
      'Karena apa yang diunggah bisa disimpan atau disebar orang lain sebagai jejak digital.',
      'Supaya mendapat banyak tanda suka.',
      'Agar akun menjadi terkenal meski isinya marah-marah.',
    ]),
    correctOptionId: 'b',
    explanation: 'Setiap unggahan, komentar, dan foto meninggalkan jejak digital. Meskipun dihapus, orang lain bisa sudah menyimpannya lewat tangkapan layar.',
    lesson: 'Berpikirlah sebelum mengunggah atau berkomentar. Jejak digital dapat bertahan sangat lama.',
  },
  {
    id: 'eth-05', category: 'ethics', title: 'Foto Teman Tanpa Izin', difficulty: 2, xp: 15,
    story: 'Saat istirahat, Sasa memotret temannya yang sedang tertidur di kelas dengan ekspresi lucu, lalu berniat mengunggahnya ke grup chat.',
    visual: {
      type: 'chat',
      props: {
        title: 'Grup Main Kelas 6',
        subtitle: '12 anggota',
        messages: [
          { side: 'in', sender: 'Sasa', text: 'Hahaha lihat deh foto Andi lagi ketiduran!', time: '10.15' },
          { side: 'in', sender: 'Sasa', text: 'Bentar lagi aku upload ke status ya biar ramai.', time: '10.15' },
          { side: 'in', sender: 'Kiko', text: 'Sasa, sudah tanya Andi belum boleh difoto atau diunggah?', time: '10.16' },
        ],
      },
    },
    investigate: {
      prompt: 'Sentuh pesan yang tidak menghargai privasi teman.',
      danger: {
        m0: 'Memotret teman saat tidak siap untuk bahan tertawaan.',
        m1: 'Mengunggah foto teman ke publik tanpa izin melanggar privasinya.',
      },
      ok: { m2: 'Pertanyaan pengingat yang tepat dari Kiko.' },
    },
    question: 'Apa aturan etika yang tepat sebelum mengunggah foto teman?',
    options: opts([
      'Langsung unggah asal fotonya tidak buram.',
      'Meminta izin kepada orang yang ada di foto, dan tidak mengunggah jika ia keberatan.',
      'Mengunggahnya di malam hari agar tidak ketahuan.',
      'Mengirim ke grup lain dulu sebelum minta izin.',
    ]),
    correctOptionId: 'b',
    explanation: 'Setiap orang berhak menentukan apakah fotonya boleh dibagikan ke internet. Menghormati privasi teman menjaga rasa aman dan kepercayaan.',
    lesson: 'Selalu minta izin sebelum mengambil atau mengunggah foto dan video orang lain.',
  },
  {
    id: 'eth-06', category: 'ethics', title: 'Pengaturan Privasi Akun Baru', difficulty: 2, xp: 15,
    story: 'Putri baru membuat akun di aplikasi berbagi video belajar. Ia melihat semua pengaturan privasi masih terbuka untuk publik.',
    visual: {
      type: 'privacy',
      props: {
        appName: 'VideoKreasi',
        username: 'Putri_Belajar',
        items: [
          { label: 'Siapa yang bisa melihat profil', detail: 'Semua pengguna di internet', status: 'Publik', risky: true },
          { label: 'Tampilkan lokasi saat unggah', detail: 'Menyertakan nama kota & sekolah', status: 'Aktif', risky: true },
          { label: 'Siapa yang bisa mengirim pesan', detail: 'Siapa saja termasuk orang asing', status: 'Semua Orang', risky: true },
        ],
        note: 'Akun baru sering mengatur privasi terbuka secara bawaan.',
      },
    },
    investigate: {
      prompt: 'Sentuh pengaturan privasi yang berisiko bagi anak.',
      danger: {
        p0: 'Profil publik membuat orang asing bebas melihat seluruh aktivitasmu.',
        p1: 'Lokasi aktif bisa membocorkan di mana kamu bersekolah atau tinggal.',
        p2: 'Orang asing bisa langsung mengirim pesan pribadi kepadamu.',
      },
      ok: { note: 'Pengingat bahwa pengaturan bawaan aplikasi perlu diperiksa ulang.' },
    },
    challenge: {
      type: 'privacy',
      prompt: 'Atur ketiga sakelar privasi berikut ke mode paling aman untuk Putri:',
      items: [
        { label: 'Profil Privat (Hanya Teman)', onLabel: 'Hanya teman yang disetujui', offLabel: 'Semua orang di internet', safeState: true, initialSafe: false },
        { label: 'Sembunyikan Lokasi', onLabel: 'Lokasi disembunyikan', offLabel: 'Lokasi tampil otomatis', safeState: true, initialSafe: false },
        { label: 'Batasi Pesan dari Orang Asing', onLabel: 'Orang asing tidak bisa chat', offLabel: 'Siapa saja boleh chat', safeState: true, initialSafe: false },
      ],
    },
    question: 'Apa yang sebaiknya dilakukan saat baru membuat akun aplikasi atau game?',
    options: opts([
      'Membiarkan pengaturan bawaan agar cepat dipakai.',
      'Membuka semua akses supaya pengikutnya cepat bertambah.',
      'Memeriksa dan mengatur privasi menjadi privat bersama orang tua.',
      'Menuliskan alamat lengkap di bio profil.',
    ]),
    correctOptionId: 'c',
    explanation: 'Pengaturan bawaan aplikasi sering dibuat terbuka. Mengubahnya menjadi privat membantu melindungi data diri dan mencegah gangguan orang asing.',
    lesson: 'Selalu periksa pengaturan privasi setiap kali membuat akun baru.',
  },
  {
    id: 'eth-07', category: 'ethics', title: 'Komentar Pedas di Kolom Diskusi', difficulty: 3, xp: 20,
    story: 'Di video tutorial kerajinan tangan seorang pelajar, banyak komentar mulai berdebat kasar karena beda pendapat tentang cara melipat kertas.',
    visual: {
      type: 'social',
      props: {
        post: { author: 'Kreasi_Dina', time: '5 jam yang lalu', text: 'Cara membuat origami burung sederhana untuk tugas SBdP.', image: 'video', likes: 64 },
        comments: [
          { author: 'Robby', time: '3 jam', text: 'Caramu salah banget, nggak berguna videonya!' },
          { author: 'Lina', time: '2 jam', text: 'Makasih Dina! Aku biasanya lipat ujungnya dulu, hasilnya juga rapi.' },
        ],
      },
    },
    investigate: {
      prompt: 'Sentuh komentar yang tidak sopan dalam berdiskusi.',
      danger: {
        c0: 'Memberi kritik dengan merendahkan dan menyebut "nggak berguna" itu menyakiti.',
      },
      ok: {
        post: 'Dina berbagi tutorial yang bermanfaat.',
        c1: 'Contoh berbeda pendapat yang tetap sopan dan menghargai.',
      },
    },
    challenge: {
      type: 'reply',
      prompt: 'Kalau kamu punya cara melipat origami yang berbeda, komentar mana yang paling sopan untuk Dina?',
      sender: 'Kreasi_Dina',
      incoming: 'Cara membuat origami burung sederhana untuk tugas SBdP.',
      choices: [
        { id: 'd1', text: 'Caramu salah banget, nggak berguna videonya!', safe: false, feedback: 'Komentar kasar membuat pembuat karya sedih dan tidak memberi saran yang baik.' },
        { id: 'd2', text: 'Terima kasih tutorialnya Dina! Aku juga coba melipat ujungnya dulu, hasilnya rapi.', safe: true, feedback: 'Keren! Menghargai usaha teman sambil berbagi cara lain dengan sopan.' },
        { id: 'd3', text: 'Jelek banget hasilnya, mending hapus aja.', safe: false, feedback: 'Menghina karya orang lain termasuk perilaku menyakiti di dunia maya.' },
      ],
    },
    question: 'Bagaimana cara memberi masukan yang baik di internet jika pendapat kita berbeda?',
    options: opts([
      'Menulis dengan huruf besar dan kata-kata tajam supaya dibaca.',
      'Menyampaikan saran dengan bahasa yang sopan dan menghargai usaha orang lain.',
      'Mengajak teman-teman memberi tanda tidak suka beramai-ramai.',
      'Mengejek pembuat video di grup lain.',
    ]),
    correctOptionId: 'b',
    explanation: 'Di balik layar ada manusia yang punya perasaan. Beda pendapat itu wajar, asalkan disampaikan dengan sopan tanpa merendahkan.',
    lesson: 'Terapkan sopan santun di dunia maya sama seperti saat berbicara langsung.',
  },
  {
    id: 'eth-08', category: 'ethics', title: 'Keseimbangan Waktu Layar', difficulty: 3, xp: 20,
    story: 'Sudah jam 21.30 malam, Galang masih terus bermain game online karena takut kalah peringkat. Besok pagi ada ulangan dan matanya sudah terasa perih.',
    visual: {
      type: 'alert',
      props: {
        from: 'Pengingat Waktu Layar',
        title: 'Kamu sudah bermain 4 jam hari ini',
        details: [
          { label: 'Waktu sekarang', value: '21.30 WIB' },
          { label: 'Tugas sekolah', value: 'Belajar ulangan besok' },
          { label: 'Kondisi', value: 'Mata lelah & mengantuk' },
        ],
        note: 'Teman di game masih mengajak: "Satu ronde lagi yuk!"',
        actions: ['Istirahat Sekarang', 'Main Terus'],
      },
    },
    investigate: {
      prompt: 'Sentuh tanda bahwa sudah waktunya berhenti bermain.',
      danger: {
        d0: 'Sudah larut malam (21.30), waktunya tidur agar besok segar.',
        d2: 'Mata lelah adalah sinyal tubuh butuh istirahat dari layar.',
        note: 'Ajakan "satu ronde lagi" sering membuat lupa waktu.',
      },
      ok: {
        title: 'Pengingat ini membantumu menjaga kesehatan.',
        d1: 'Belajar untuk ulangan adalah prioritas penting.',
      },
    },
    challenge: {
      type: 'classify',
      title: 'Latihan Praktik: Pilah Kebiasaan Waktu Layar',
      prompt: 'Pilah mana kebiasaan memakai HP/game yang sehat dan mana yang tidak sehat:',
      labels: ['Sehat', 'Kurang Sehat'],
      items: [
        { id: 's1', text: 'Bermain game maksimal sesuai kesepakatan waktu, lalu belajar & tidur tepat waktu', safe: true, hint: 'Menjaga batas waktu membuat belajar dan istirahat tetap seimbang.' },
        { id: 's2', text: 'Diam-diam bermain game sampai tengah malam meski mata sudah perih', safe: false, hint: 'Kurang tidur dan mata lelah mengganggu kesehatan serta konsentrasi di sekolah.' },
        { id: 's3', text: 'Istirahat sejenak dari layar setiap 30–60 menit dan berolahraga di luar', safe: true, hint: 'Mengistirahatkan mata dan bergerak aktif sangat baik untuk tubuh.' },
      ],
    },
    question: 'Apa sikap bijak mengelola waktu bermain HP dan game?',
    options: opts([
      'Terus bermain sampai baterai habis.',
      'Mematuhi batas waktu layar, mendahulukan belajar dan istirahat tidur yang cukup.',
      'Mematikan pengingat waktu layar agar tidak mengganggu.',
      'Diam-diam bermain di balik selimut sampai tengah malam.',
    ]),
    correctOptionId: 'b',
    explanation: 'Bermain game itu boleh sebagai hiburan, tetapi kesehatan mata, tidur cukup, dan kewajiban belajar tetap lebih penting.',
    lesson: 'Seimbangkan waktu layar dengan belajar, istirahat, dan aktivitas di dunia nyata.',
  },
  {
    id: 'eth-09', category: 'ethics', title: 'Rantai Pesan Berisi Ancaman', difficulty: 3, xp: 20,
    story: 'Tono menerima pesan berantai di grup: "Kirim pesan ini ke 15 teman dalam 5 menit, kalau tidak akunmu akan terblokir selamanya!"',
    visual: {
      type: 'chat',
      props: {
        title: 'Grup Sepak Bola SD',
        subtitle: '20 anggota',
        messages: [
          { side: 'in', sender: 'Riko', text: 'Latihan hari Sabtu jam 8 pagi ya.', time: '16.10' },
          { side: 'in', sender: 'Bram', text: 'PERINGATAN!! Kirim pesan ini ke 15 teman dalam 5 menit, kalau tidak akunmu akan diblokir selamanya!', time: '16.12' },
          { side: 'in', sender: 'Bram', text: 'Aku sudah kirim, cepat kirim juga!', time: '16.12' },
        ],
      },
    },
    investigate: {
      prompt: 'Sentuh pesan berantai yang memaksa dengan rasa takut.',
      danger: {
        m1: 'Ancaman akun terblokir kalau tidak meneruskan pesan adalah hoaks pesan berantai.',
        m2: 'Memaksa orang lain terburu-buru menyebarkan pesan yang tidak benar.',
      },
      ok: { m0: 'Informasi latihan biasa. Aman.' },
    },
    question: 'Apa yang harus dilakukan terhadap pesan berantai seperti itu?',
    options: opts([
      'Langsung meneruskan ke 15 teman karena takut akun diblokir.',
      'Berhenti meneruskan (putuskan rantainya) dan jelaskan dengan sopan bahwa itu hoaks.',
      'Mengubah angkanya menjadi 20 teman lalu mengirim ulang.',
      'Memarahi pengirim dengan kata kasar di grup.',
    ]),
    correctOptionId: 'b',
    explanation: 'Pesan berantai tidak punya kekuatan memblokir akun siapa pun. Memutus rantai pesan mencegah teman-teman lain ikut panik.',
    lesson: 'Putuskan rantai hoaks dengan tidak ikut meneruskan pesan yang mengancam atau menakut-nakuti.',
  },
  {
    id: 'eth-10', category: 'ethics', title: 'Cek Ulang Informasi Sebelum Membagikan', difficulty: 3, xp: 20,
    story: 'Beredar foto jalan raya banjir dengan keterangan "Jalan depan SD Harapan banjir besar hari ini!". Padahal saat dilihat, di foto itu terlihat pohon dan papan nama dari kota lain, dan cuacanya di sekolah cerah.',
    visual: {
      type: 'news',
      props: {
        site: 'teruskan-grup.example',
        author: 'Diteruskan berkali-kali',
        date: 'Foto lama tahun 2021',
        headline: 'Hati-hati! Jalan Depan SD Harapan Banjir Setinggi Pinggang Hari Ini!',
        body: 'Semua orang tua diminta tidak menjemput anak lewat jalan utama karena banjir parah pagi ini.',
        shareNote: 'Diteruskan berkali-kali — sudah dicek belum?',
      },
    },
    investigate: {
      prompt: 'Sentuh bukti bahwa informasi ini tidak sesuai kenyataan.',
      danger: {
        source: 'Berasal dari pesan terusan yang tidak jelas siapa pengirim pertamanya.',
        date: 'Foto lama dipakai ulang seolah-olah terjadi hari ini.',
        headline: 'Isi judul bertentangan dengan kondisi nyata di sekolah hari ini.',
      },
      ok: {
        body: 'Informasi tentang penjemputan harus dikonfirmasi langsung ke guru atau pihak sekolah.',
        note: 'Label "Diteruskan berkali-kali" menjadi pengingat untuk mengecek kebenaran.',
      },
    },
    question: 'Mengapa memakai foto lama untuk berita hari ini berbahaya?',
    options: opts([
      'Karena bisa membuat orang tua panik dan menyebarkan kabar yang salah.',
      'Tidak berbahaya selama fotonya terlihat jelas.',
      'Justru bagus agar grup menjadi ramai.',
      'Supaya orang lain rajin melihat foto lama.',
    ]),
    correctOptionId: 'a',
    explanation: 'Foto asli dari kejadian lama sering dipakai lagi untuk membuat berita palsu seolah terjadi sekarang. Selalu cocokkan tanggal, lokasi, dan sumber resmi.',
    lesson: 'Foto yang terlihat nyata belum tentu terjadi hari ini. Biasakan Saring sebelum Sharing.',
  },
]
