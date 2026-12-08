import { opts } from './caseHelpers.js'

// Materi Dunia A — Keamanan Digital (10 kasus).
// difficulty: 1 = Mudah (level 1–3), 2 = Sedang (4–6), 3 = Sulit (7–10)
// story, question, options, correctOptionId, dan lesson mengikuti materi asli.
// explanation = penjelasan singkat tambahan (draf), boleh disunting.
export const securityCases = [
  {
    id: 'sec-01', category: 'security', title: 'Link Hadiah Gratis', difficulty: 1, xp: 10,
    story: `Saat sedang bermain HP, Raka menerima pesan dari nomor tidak dikenal. Pesan tersebut berbunyi, "Selamat! Kamu mendapatkan hadiah HP gratis. Klik link ini untuk mengambil hadiahmu!"`,
    visual: {
      type: 'chat',
      props: {
        title: 'Nomor Tidak Dikenal',
        subtitle: '0812-XXXX-XXXX',
        banner: 'Nomor ini tidak ada di kontakmu',
        messages: [
          { side: 'in', text: 'SELAMAT! Kamu mendapatkan hadiah HP gratis.', time: '09.15' },
          {
            side: 'in',
            text: 'Klik link ini untuk mengambil hadiahmu!',
            link: 'www.hadiah-gratis.example',
            time: '09.15',
          },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      danger: {
        banner: 'Nomor ini tidak ada di kontakmu. Orang asing bisa saja berniat buruk.',
        m0: 'Hadiah gratis yang tiba-tiba datang biasanya jebakan.',
        m1: 'Disuruh cepat-cepat mengeklik link? Hati-hati, itu cara penipu.',
      },
    },
    challenge: {
      type: 'classify',
      title: 'Latihan Praktik: Pilah Pesan Aman atau Jebakan',
      prompt: 'Tentukan apakah pesan atau tautan berikut aman atau berbahaya:',
      items: [
        { id: 'l1', text: 'hadiah-hp-gratis-klik.example (dari nomor asing)', safe: false, hint: 'Tautan hadiah mendadak dari nomor asing adalah jebakan penipuan.' },
        { id: 'l2', text: 'Pengumuman resmi sekolah dari guru wali kelas di grup resmi', safe: true, hint: 'Informasi dari guru wali kelas di grup resmi dapat dipercaya.' },
        { id: 'l3', text: 'Isi alamat rumah & nomor HP untuk ambil undian gratis', safe: false, hint: 'Jangan pernah mengisi alamat atau data pribadi di tautan tidak dikenal.' },
      ],
    },
    question: 'Apa yang sebaiknya Raka lakukan?',
    options: opts(['Langsung membuka link.', 'Mengirim pesan tersebut kepada teman.', 'Mengabaikan pesan dan memberi tahu orang tua.', 'Mengisi nama dan alamat agar hadiah dikirim.']),
    correctOptionId: 'c',
    explanation: 'Pesan dari nomor yang tidak dikenal dan menjanjikan hadiah gratis biasanya penipuan. Link di dalamnya bisa dipakai untuk mencuri data atau akunmu.',
    lesson: 'Jangan mudah percaya hadiah dari sumber yang tidak dikenal, terutama jika meminta kita mengeklik tautan.',
  },
  {
    id: 'sec-02', category: 'security', title: 'Password Akun Game', difficulty: 1, xp: 10,
    story: 'Doni memiliki akun game yang sudah mencapai level tinggi. Temannya meminta password agar bisa mencoba memainkan akun tersebut.',
    visual: {
      type: 'chat',
      props: {
        title: 'Dimas',
        subtitle: 'online',
        messages: [
          { side: 'in', text: 'Don, sudah ngerjain PR belum?', time: '16.01' },
          {
            side: 'in',
            text: 'Aku mau coba main akun gamemu yang levelnya tinggi itu dong.',
            time: '16.02',
          },
          { side: 'in', text: 'Kirim password-nya ke aku ya.', time: '16.02' },
          { side: 'in', text: 'Kita kan teman dekat!', time: '16.02' },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      danger: {
        m1: 'Dia ingin memakai akunmu. Akunmu bisa dipakai sembarangan.',
        m2: 'Password itu rahasia! Jangan dikirim ke siapa pun, bahkan teman.',
        m3: 'Alasan "teman dekat" sering dipakai supaya kita menurut.',
      },
      ok: { m0: 'Pertanyaan biasa antar teman. Aman.' },
    },
    challenge: {
      type: 'password',
      prompt: 'Sebelum menjawab, coba rancang contoh password yang kuat dan aman untuk akun game Doni:',
      forbidden: ['doni', 'dimas', 'password', '123456', 'qwerty'],
    },
    question: 'Apa tindakan paling aman?',
    options: opts(['Memberikan password karena dia teman dekat.', 'Mengirim password melalui chat.', 'Menolak membagikan password kepada siapa pun.', 'Mengganti password menjadi nama sendiri.']),
    correctOptionId: 'c',
    explanation: 'Password itu seperti kunci rumahmu. Teman dekat pun tidak perlu memegangnya, karena akunmu bisa disalahgunakan atau password-nya bocor ke orang lain.',
    lesson: 'Password adalah informasi pribadi yang harus dijaga, bahkan dari teman sendiri.',
  },
  {
    id: 'sec-03', category: 'security', title: 'Foto dan Informasi Pribadi', difficulty: 1, xp: 10,
    story: 'Sinta ingin membuat profil game. Ia mengunggah foto dirinya memakai seragam sekolah dan menuliskan nama lengkap, nama sekolah, serta alamat rumah.',
    visual: {
      type: 'gameprofile',
      props: {
        game: 'Arena Pahlawan',
        username: 'Sinta_Star',
        level: 12,
        fields: [
          { label: 'Nama pengguna', value: 'Sinta_Star' },
          { label: 'Foto profil', value: 'Memakai seragam sekolah' },
          { label: 'Nama lengkap', value: 'Sinta Ayu Lestari' },
          { label: 'Sekolah', value: 'SD Negeri Contoh' },
          { label: 'Alamat', value: 'Jl. Contoh No. 12' },
        ],
        visibility: 'Terlihat oleh semua pemain',
        actions: ['Simpan profil', 'Ubah dulu'],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh bagian profil yang terlalu pribadi untuk dilihat semua orang.',
      danger: {
        f1: 'Foto berseragam bisa menunjukkan sekolahmu kepada orang asing.',
        f2: 'Nama lengkap tidak perlu dipajang di profil game.',
        f3: 'Nama sekolah membuat orang tahu di mana kamu belajar.',
        f4: 'Alamat rumah itu sangat pribadi. Jangan ditulis!',
        visibility: 'Semua pemain, termasuk orang asing, bisa membaca profil ini.',
      },
      ok: { f0: 'Nama panggilan seperti ini aman, asal bukan nama aslimu.' },
    },
    challenge: {
      type: 'privacy',
      prompt: 'Bantu Sinta mengatur profil gamenya supaya informasi pribadinya terlindungi:',
      items: [
        { label: 'Gunakan Avatar Kartun (bukan foto berseragam)', onLabel: 'Memakai avatar kartun', offLabel: 'Foto seragam sekolah terlihat', safeState: true, initialSafe: false },
        { label: 'Sembunyikan Nama Lengkap, Sekolah & Alamat', onLabel: 'Informasi pribadi disembunyikan', offLabel: 'Ditampilkan di profil', safeState: true, initialSafe: false },
        { label: 'Profil Hanya untuk Teman Terpercaya', onLabel: 'Hanya teman dekat', offLabel: 'Terlihat semua pemain asing', safeState: true, initialSafe: false },
      ],
    },
    question: 'Apa yang seharusnya dilakukan Sinta?',
    options: opts(['Membagikan informasi tersebut agar mudah dikenal.', 'Menghapus informasi pribadi dan meminta bantuan orang tua mengatur profil.', 'Menambahkan nomor telepon agar teman mudah menghubungi.', 'Membagikan alamat rumah hanya kepada pemain yang ramah.']),
    correctOptionId: 'b',
    explanation: 'Foto seragam, nama sekolah, dan alamat bisa membuat orang asing tahu di mana kamu berada. Orang tua bisa membantu mengatur profil supaya aman.',
    lesson: 'Jangan sembarangan membagikan identitas, alamat, nomor telepon, atau lokasi pribadi di internet.',
  },
  {
    id: 'sec-04', category: 'security', title: 'Permintaan Kode OTP', difficulty: 2, xp: 15,
    story: 'Sebuah akun yang mengaku sebagai petugas game mengirim pesan kepada Bima. Orang tersebut mengatakan bahwa akun Bima bermasalah dan meminta kode OTP yang baru saja masuk ke HP.',
    visual: {
      type: 'chat',
      props: {
        title: 'Petugas Game',
        subtitle: 'akun belum terverifikasi',
        banner: 'Akun ini belum terverifikasi',
        messages: [
          {
            side: 'in',
            sender: 'SMS',
            text: 'Kode OTP kamu: 482913. Jangan berikan kode ini kepada siapa pun.',
            time: '19.30',
          },
          { side: 'in', text: 'Halo Bima, akunmu sedang bermasalah.', time: '19.31' },
          {
            side: 'in',
            text: 'Sebutkan kode OTP yang baru masuk ke HP-mu supaya akunmu kembali normal.',
            time: '19.31',
          },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      danger: {
        banner: 'Mengaku petugas, tetapi akunnya belum terverifikasi. Patut dicurigai.',
        m1: 'Dibuat seolah ada masalah supaya kamu panik dan menurut.',
        m2: 'Petugas asli tidak pernah meminta kode OTP!',
      },
      ok: { m0: 'Pesan SMS ini resmi, dan justru mengingatkanmu menjaga kodenya.' },
    },
    challenge: {
      type: 'reply',
      prompt: 'Jika ada yang meminta kode OTP lewat chat, mana sikap atau tanggapan yang paling aman?',
      sender: 'Petugas Game',
      incoming: 'Sebutkan kode OTP yang baru masuk ke HP-mu supaya akunmu kembali normal.',
      choices: [
        { id: 'r1', text: 'Ini kodenya: 482913, tolong cepat perbaiki ya.', safe: false, feedback: 'Bahaya! Dengan kode OTP itu, penipu bisa langsung membajak akunmu.' },
        { id: 'r2', text: '(Tidak membalas, tutup chat, blokir akun, dan lapor ke orang tua)', safe: true, feedback: 'Tepat! Penipu tidak perlu diladeni. Segera blokir dan minta bantuan orang tua.' },
        { id: 'r3', text: 'Saya kirim screenshot SMS-nya saja ya.', safe: false, feedback: 'Screenshot SMS tetap memperlihatkan kode OTP-nya, jadi sama berbahayanya!' },
      ],
    },
    question: 'Apa yang harus Bima lakukan?',
    options: opts(['Mengirimkan kode OTP agar akun kembali normal.', 'Mengirim screenshot pesan tersebut.', 'Tidak memberikan kode OTP dan meminta bantuan orang tua.', 'Memberikan kode OTP jika orang tersebut mengetahui nama gamenya.']),
    correctOptionId: 'c',
    explanation: 'Petugas game yang asli tidak pernah meminta kode OTP. Kalau kode itu diberikan, orang lain bisa masuk ke akunmu. Screenshot yang memperlihatkan kode juga berbahaya.',
    lesson: 'Kode OTP merupakan kode rahasia. Jangan memberikannya kepada orang lain.',
  },
  {
    id: 'sec-05', category: 'security', title: 'Permintaan Pertemanan Orang Asing', difficulty: 2, xp: 15,
    story: 'Ketika bermain game online, Fajar mendapat permintaan pertemanan dari pemain yang tidak dikenalnya. Pemain itu mengajak Fajar mengobrol dan menanyakan nama lengkap serta sekolahnya.',
    visual: {
      type: 'gamechat',
      props: {
        game: 'Arena Pahlawan',
        status: 'Permintaan pertemanan',
        lines: [
          { type: 'system', text: 'PemainMisterius88 ingin berteman denganmu.' },
          {
            type: 'private',
            player: 'PemainMisterius88',
            level: 35,
            text: 'Halo! Seru ya mainnya.',
          },
          { type: 'private', player: 'PemainMisterius88', level: 35, text: 'Siapa nama lengkapmu?' },
          { type: 'private', player: 'PemainMisterius88', level: 35, text: 'Sekolah di mana?' },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      danger: {
        l0: 'Kamu tidak mengenal pemain ini. Jangan langsung menerima pertemanan.',
        l2: 'Nama lengkap itu data pribadi. Jangan diberikan ke orang asing.',
        l3: 'Menanyakan sekolahmu bisa jadi cara mencari tahu di mana kamu berada.',
      },
      ok: { l1: 'Sapaan biasa. Tapi lihat apa yang ia tanyakan sesudahnya.' },
    },
    question: 'Bagaimana sebaiknya Fajar bersikap?',
    options: opts(['Menjawab semua pertanyaan agar cepat akrab.', 'Memberikan informasi sekolah saja.', 'Tidak membagikan informasi pribadi dan segera mengakhiri percakapan jika merasa tidak nyaman.', 'Mengirim foto rumah agar pemain tersebut percaya.']),
    correctOptionId: 'c',
    explanation: 'Orang yang baru dikenal di game belum tentu seperti yang ia katakan. Nama lengkap dan sekolah membuatmu mudah dicari, jadi lebih aman tidak membagikannya.',
    lesson: 'Tidak semua orang yang ditemui di internet memiliki niat baik.',
  },
  {
    id: 'sec-06', category: 'security', title: 'Aplikasi Tidak Dikenal', difficulty: 2, xp: 15,
    story: 'Alya melihat iklan aplikasi game yang menawarkan koin gratis tanpa batas. Ia diminta mengunduh aplikasi dari sebuah situs yang tidak dikenal dan mengizinkan akses ke kamera serta kontak.',
    visual: {
      type: 'permission',
      props: {
        url: 'koin-gratis-apk.example',
        appName: 'Koin Gratis Tanpa Batas',
        claim: '5,0 bintang · 1 juta unduhan',
        permissions: [
          { label: 'Kamera', icon: 'camera' },
          { label: 'Kontak', icon: 'contacts' },
          { label: 'Internet', icon: 'internet' },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      danger: {
        url: 'Situs yang tidak dikenal. Aplikasi sebaiknya diunduh dari toko resmi.',
        app: 'Koin gratis tanpa batas itu terlalu bagus untuk jadi nyata.',
        p0: 'Game koin tidak butuh kameramu!',
        p1: 'Game koin tidak perlu membaca kontak teman-temanmu.',
      },
      ok: { p2: 'Game online memang butuh internet. Ini wajar.' },
    },
    challenge: {
      type: 'permissions',
      prompt: 'Bayangkan kamu memeriksa izin aplikasi game di HP. Izin mana yang wajar dan mana yang harus ditolak?',
      items: [
        { id: 'cam', label: 'Akses Kamera', allow: false, reason: 'Game koin tidak butuh kamera — tolak izin yang tidak masuk akal!' },
        { id: 'con', label: 'Akses Kontak Telepon', allow: false, reason: 'Aplikasi tidak boleh membaca nomor telepon teman dan keluargamu.' },
        { id: 'net', label: 'Akses Internet', allow: true, reason: 'Game online memang membutuhkan koneksi internet agar bisa dimainkan.' },
      ],
    },
    question: 'Apa tindakan yang paling tepat?',
    options: opts(['Mengunduhnya karena menawarkan koin gratis.', 'Mengizinkan semua akses agar aplikasi berjalan.', 'Tidak mengunduh aplikasi dan meminta orang tua memeriksa keamanannya.', 'Mengirimkan aplikasi tersebut kepada teman.']),
    correctOptionId: 'c',
    explanation: 'Aplikasi dari situs yang tidak dikenal bisa berisi program berbahaya. Izin ke kamera dan kontak yang tidak diperlukan game juga patut dicurigai.',
    lesson: 'Unduh aplikasi dari sumber resmi dan perhatikan izin akses yang diminta.',
  },
  {
    id: 'sec-07', category: 'security', title: 'Wi-Fi Gratis', difficulty: 3, xp: 20,
    story: 'Saat berada di tempat umum, Nino menemukan Wi-Fi gratis dengan nama "FREE INTERNET". Ia ingin menggunakan jaringan tersebut untuk masuk ke akun game miliknya.',
    visual: {
      type: 'wifi',
      props: {
        networks: [
          { name: 'FREE INTERNET', secured: false, signal: 3 },
          { name: 'Wifi-Toko-Roti', secured: true, signal: 3 },
          { name: 'Kantor_Desa', secured: true, signal: 2 },
        ],
        actions: ['Sambungkan', 'Batal'],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh jaringan Wi-Fi yang paling mencurigakan.',
      danger: {
        n0: 'Terbuka tanpa password dan tidak jelas pemiliknya. Orang jahat bisa mengintip apa yang kamu ketik.',
      },
      ok: {
        n1: 'Jaringan berpassword milik toko. Lebih aman, tetapi tetap tanyakan orang tua.',
        n2: 'Jaringan berpassword milik kantor. Bukan untuk umum, jangan asal dicoba.',
      },
    },
    challenge: {
      type: 'classify',
      title: 'Latihan Praktik: Pilah Aktivitas Wi-Fi Publik',
      prompt: 'Saat terpaksa memakai Wi-Fi umum di luar rumah, mana aktivitas yang aman dan mana yang berisiko?',
      labels: ['Aman', 'Berisiko'],
      items: [
        { id: 'w1', text: 'Memasukkan password akun game atau akun penting di Wi-Fi terbuka', safe: false, hint: 'Orang asing di jaringan terbuka bisa mengintip password yang kamu ketik.' },
        { id: 'w2', text: 'Memakai kuota seluler pribadi atau hotspot orang tua saat login akun', safe: true, hint: 'Jaringan pribadi/orang tua jauh lebih aman untuk membuka akun.' },
        { id: 'w3', text: 'Membuka aplikasi yang meminta kode OTP di Wi-Fi gratis tanpa password', safe: false, hint: 'Hindari aktivitas sensitif seperti OTP dan password di Wi-Fi publik.' },
      ],
    },
    question: 'Apa pilihan paling aman?',
    options: opts(['Langsung terhubung dan memasukkan password akun.', 'Meminta orang tua memastikan jaringan tersebut aman dan menghindari memasukkan informasi penting melalui jaringan yang tidak tepercaya.', 'Membagikan password Wi-Fi kepada semua orang.', 'Menggunakan jaringan tersebut untuk membuka semua akun.']),
    correctOptionId: 'b',
    explanation: 'Wi-Fi terbuka bisa dibuat orang jahat untuk mengintip apa yang kamu ketik. Jangan masukkan password saat memakainya, dan tanyakan dulu pada orang tua.',
    lesson: 'Jangan sembarangan menggunakan jaringan Wi-Fi yang tidak dikenal, terutama untuk aktivitas yang melibatkan informasi penting.',
  },
  {
    id: 'sec-08', category: 'security', title: 'Akun Tiba-Tiba Keluar', difficulty: 3, xp: 20,
    story: 'Tiba-tiba akun game milik Rafi keluar sendiri. Ketika mencoba masuk kembali, password yang biasa digunakan tidak bisa dipakai. Ia juga menerima pemberitahuan adanya aktivitas masuk dari perangkat yang tidak dikenal.',
    visual: { type: 'alert', props: {
      from: 'Keamanan Akun Game', title: 'Ada yang masuk ke akunmu',
      details: [
        { label: 'Perangkat', value: 'Tidak dikenal' },
        { label: 'Waktu', value: 'Hari ini, 20.41' },
        { label: 'Lokasi', value: 'Kota yang belum pernah kamu kunjungi' },
      ],
      note: 'Password lama tidak bisa dipakai lagi.', actions: ['Ini bukan aku', 'Ini aku'],
    } },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      danger: {
        d0: 'Perangkat yang tidak dikenal masuk ke akunmu. Ini tanda bahaya.',
        d2: 'Lokasi yang belum pernah kamu kunjungi. Bukan kamu yang masuk!',
        note: 'Password lama tiba-tiba tidak bisa dipakai. Mungkin sudah diganti orang lain.',
      },
      ok: {
        d1: 'Waktu kejadian saja belum menunjukkan bahaya.',
        title: 'Ini peringatan dari aplikasinya. Isinya yang perlu kamu periksa.',
      },
    },
    challenge: {
      type: 'order',
      prompt: 'Urutkan 3 langkah menyelamatkan akun Rafi dari awal sampai akhir (klik nomor 1, 2, lalu 3):',
      steps: [
        { id: 's2', text: 'Gunakan fitur pemulihan resmi aplikasi & buat password baru yang kuat', order: 2 },
        { id: 's3', text: 'Aktifkan pengamanan tambahan agar penyusup tidak bisa masuk lagi', order: 3 },
        { id: 's1', text: 'Jangan panik dan segera minta pendampingan orang tua', order: 1 },
      ],
    },
    question: 'Apa langkah terbaik yang harus dilakukan Rafi?',
    options: opts(['Terus mencoba password secara acak.', 'Membuat akun baru dan mengabaikan kejadian tersebut.', 'Meminta bantuan orang tua untuk mengamankan akun melalui fitur pemulihan resmi dan mengganti password.', 'Mengirimkan kode pemulihan kepada orang yang menawarkan bantuan.']),
    correctOptionId: 'c',
    explanation: 'Akun yang keluar sendiri dan ada masuk dari perangkat asing adalah tanda akun mungkin diretas. Jalur pemulihan resmi, dibantu orang tua, adalah cara yang aman untuk mendapatkannya kembali.',
    lesson: 'Kenali tanda-tanda akun mungkin diretas dan gunakan jalur pemulihan resmi.',
  },
  {
    id: 'sec-09', category: 'security', title: 'File Mencurigakan dari Teman', difficulty: 3, xp: 20,
    story: 'Di grup kelas, Dika menerima file bernama "Foto_Kelas.exe" dari akun temannya. Temannya mengatakan bahwa file itu berisi foto kegiatan sekolah. Namun, Dika belum pernah melihat file dengan jenis tersebut sebelumnya.',
    visual: {
      type: 'chat',
      props: {
        title: 'Grup Kelas 6A',
        subtitle: '15 anggota',
        messages: [
          { side: 'in', sender: 'Raka', text: 'Eh, besok ada PR Matematika ya?', time: '10.03' },
          {
            side: 'in',
            sender: 'Gilang',
            text: 'Ini foto kegiatan sekolah kemarin.',
            time: '10.05',
          },
          { side: 'in', sender: 'Gilang', text: 'Ayo cepat buka!', time: '10.05' },
          { side: 'in', sender: 'Gilang', text: 'Berkas:', link: 'Foto_Kelas.exe', time: '10.05' },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      danger: {
        m1: 'Katanya foto, tetapi berkas di bawah berakhiran .exe. Tidak cocok!',
        m2: 'Disuruh cepat-cepat buka tanpa penjelasan. Hati-hati.',
        m3: '.exe adalah program, bukan foto. Bisa merusak perangkat.',
      },
      ok: { m0: 'Obrolan biasa antar teman sekelas. Aman.' },
    },
    challenge: {
      type: 'classify',
      title: 'Latihan Praktik: Kenali Jenis File',
      prompt: 'Pilah mana berkas foto/dokumen biasa dan mana berkas program yang berbahaya jika dibuka sembarangan:',
      items: [
        { id: 'f1', text: 'Foto_Lomba_17an.jpg (dikirim resmi oleh wali kelas)', safe: true, hint: '.jpg adalah format foto standar.' },
        { id: 'f2', text: 'Foto_Kelas.exe (disuruh cepat dibuka di chat)', safe: false, hint: '.exe adalah file program yang bisa merusak atau mencuri data!' },
        { id: 'f3', text: 'Hadiah_Game_Gratis.apk (dari tautan tidak dikenal)', safe: false, hint: '.apk adalah file pemasang aplikasi dari luar toko resmi.' },
      ],
    },
    question: 'Apa yang sebaiknya Dika lakukan?',
    options: opts(['Langsung membuka file karena dikirim teman.', 'Mengunduhnya dan meneruskan ke grup lain.', 'Tidak membuka file, mengonfirmasi kepada teman melalui cara lain, dan meminta bantuan orang dewasa.', 'Mengubah nama file agar terlihat seperti foto biasa.']),
    correctOptionId: 'c',
    explanation: 'Foto biasanya berakhiran .jpg atau .png. Berkas .exe adalah program yang bisa merusak perangkat. Akun temanmu bisa saja sedang dipakai orang lain.',
    lesson: 'File yang terlihat berasal dari teman belum tentu aman. Akun teman juga bisa disalahgunakan.',
  },
  {
    id: 'sec-10', category: 'security', title: 'Tertipu dan Diminta Membayar', difficulty: 3, xp: 20,
    story: 'Reno mendapat pesan dari seseorang yang mengaku sebagai admin game. Orang tersebut mengatakan bahwa akun Reno akan dihapus jika tidak segera membayar sejumlah uang. Ia juga mengancam akan menyebarkan data akun Reno.',
    visual: {
      type: 'chat',
      props: {
        title: 'Admin Game',
        subtitle: 'akun belum terverifikasi',
        banner: 'Akun ini belum terverifikasi',
        messages: [
          {
            side: 'in',
            text: 'Akunmu akan dihapus hari ini kalau kamu tidak segera membayar!',
            time: '21.10',
          },
          { side: 'in', text: 'Kalau tidak bayar, data akunmu akan kami sebarkan.', time: '21.10' },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      danger: {
        banner: 'Admin asli tidak memakai akun yang belum terverifikasi.',
        m0: 'Menekanmu supaya takut dan terburu-buru membayar. Itu ciri penipu.',
        m1: 'Mengancam menyebarkan data. Jangan menuruti, dan beri tahu orang dewasa.',
      },
    },
    question: 'Apa tindakan paling tepat?',
    options: opts(['Langsung membayar agar akun tidak dihapus.', 'Mengirim data akun sebagai bukti kepemilikan.', 'Menyimpan bukti pesan, tidak mengirim uang atau data, memblokir dan melaporkan akun, lalu meminta bantuan orang tua.', 'Mengancam balik orang tersebut.']),
    correctOptionId: 'c',
    explanation: 'Penipu sengaja membuat takut dan terburu-buru. Kamu tidak bersalah. Simpan buktinya dan biarkan orang dewasa membantu menanganinya.',
    lesson: 'Jangan terpancing ancaman atau tekanan. Simpan bukti dan minta bantuan orang dewasa.',
  },
]
