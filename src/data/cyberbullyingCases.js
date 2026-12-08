import { opts } from './caseHelpers.js'

// Materi Dunia B — Cyberbullying (10 kasus). Aturan penulisan sama dengan securityCases.js.
// Kasus 9 (dipaksa mengirim foto) sengaja hanya berupa chat teks, tanpa gambar apa pun.
export const cyberbullyingCases = [
  {
    id: 'cyb-01', category: 'cyberbullying', title: 'Komentar Mengejek Foto', difficulty: 1, xp: 10,
    story: 'Nadia mengunggah foto hasil menggambar. Seorang teman berkomentar, "Gambarmu jelek banget, kayak anak TK!"',
    visual: { type: 'social', props: {
      post: { author: 'Nadia', time: '1 jam yang lalu', text: 'Hasil gambarku hari ini!', image: 'drawing', likes: 12 },
      comments: [
        { author: 'Salsa', time: '50 mnt', text: 'Warnanya bagus!' },
        { author: 'Kevin', time: '45 mnt', text: 'Gambarmu jelek banget, kayak anak TK!' },
      ],
    } },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh komentar yang menyakitkan.',
      danger: { c1: 'Komentar ini menghina karya Nadia dan tidak memberi saran yang baik.' },
      ok: {
        c0: 'Komentar baik seperti ini mendukung Nadia.',
        post: 'Unggahan Nadia sendiri tidak salah apa-apa.',
        image: 'Gambar buatan Nadia. Berusaha membuat karya itu hebat!',
        likes: 'Jumlah suka bukan masalahnya. Komentar jahatnyalah yang menyakitkan.',
      },
    },
    challenge: {
      type: 'checklist',
      prompt: 'Pilih 2 langkah yang tepat saat menerima komentar mengejek:',
      items: [
        { id: 'a', text: 'Menarik napas dan tidak membalas dengan hinaan', correct: true },
        { id: 'b', text: 'Membalas dengan ejekan yang lebih pedas', correct: false },
        { id: 'c', text: 'Bercerita pada orang tua atau guru jika merasa sedih/terganggu', correct: true },
        { id: 'd', text: 'Berhenti menggambar selamanya', correct: false },
      ],
    },
    question: 'Apa yang sebaiknya Nadia lakukan?',
    options: opts(['Membalas dengan ejekan yang lebih kasar.', 'Merasa dirinya tidak berbakat dan berhenti menggambar.', 'Tidak membalas dengan hinaan dan bercerita kepada orang dewasa yang dipercaya jika merasa terganggu.', 'Mengunggah foto temannya untuk diejek balik.']),
    correctOptionId: 'c',
    explanation: 'Membalas hinaan dengan hinaan hanya membuat masalah makin besar. Kamu boleh merasa sedih, dan bercerita kepada orang dewasa yang dipercaya adalah langkah yang berani.',
    lesson: 'Jangan membalas perundungan dengan perundungan. Kamu berhak mendapatkan perlakuan yang baik.',
  },
  {
    id: 'cyb-02', category: 'cyberbullying', title: 'Dikeluarkan dari Grup', difficulty: 1, xp: 10,
    story: 'Beberapa teman membuat grup chat baru dan sengaja mengeluarkan Rian. Mereka kemudian mengirim pesan di grup bahwa Rian tidak boleh ikut bermain bersama mereka.',
    visual: {
      type: 'chat',
      props: {
        title: 'Main Bareng!',
        subtitle: 'grup baru',
        messages: [
          { side: 'in', sender: 'Fikri', text: 'Ayo main bola sore ini!', time: '15.18' },
          {
            side: 'in',
            sender: 'Fikri',
            text: 'Rian sudah kita keluarkan dari grup.',
            time: '15.20',
          },
          {
            side: 'in',
            sender: 'Fikri',
            text: 'Mulai sekarang Rian tidak boleh ikut main bareng kita!',
            time: '15.21',
          },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh pesan yang menyakiti Rian.',
      danger: {
        m1: 'Mengeluarkan Rian dengan sengaja untuk mengucilkannya.',
        m2: 'Melarang Rian ikut bermain. Itu termasuk perundungan.',
      },
      ok: { m0: 'Ajakan main biasa. Tidak berbahaya.' },
    },
    question: 'Apa tindakan yang tepat?',
    options: opts(['Membuat grup untuk mengucilkan mereka juga.', 'Mengirim pesan marah kepada semua anggota.', 'Bercerita kepada guru atau orang tua dan tetap bergaul dengan teman yang memperlakukannya dengan baik.', 'Berhenti berteman dengan semua orang.']),
    correctOptionId: 'c',
    explanation: 'Dikucilkan itu menyakitkan, tetapi membalas dengan mengucilkan balik tidak menyelesaikan apa-apa. Teman yang baik masih ada, dan orang dewasa bisa membantu.',
    lesson: 'Mengucilkan seseorang secara sengaja dapat menjadi bentuk perundungan.',
  },
  {
    id: 'cyb-03', category: 'cyberbullying', title: 'Stiker Memalukan', difficulty: 1, xp: 10,
    story: 'Foto Dito diubah menjadi stiker lucu tanpa izin. Teman-temannya terus mengirim stiker tersebut ke grup kelas sambil menertawakannya.',
    visual: {
      type: 'chat',
      props: {
        title: 'Grup Kelas 6A',
        subtitle: '15 anggota',
        messages: [
          {
            side: 'in',
            sender: 'Rani',
            text: 'Jangan lupa besok bawa buku gambar ya.',
            time: '13.38',
          },
          {
            side: 'in',
            sender: 'Budi',
            text: 'Stiker wajah Dito yang sudah diedit jadi lucu',
            time: '13.40',
          },
          { side: 'in', sender: 'Raka', text: 'Wkwkwk kirim lagi dong stikernya!', time: '13.41' },
          {
            side: 'in',
            sender: 'Budi',
            text: 'Stiker wajah Dito yang sudah diedit jadi lucu',
            time: '13.41',
          },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh pesan yang mempermalukan Dito.',
      danger: {
        m1: 'Wajah Dito diedit tanpa izin untuk ditertawakan.',
        m2: 'Menyuruh stiker dikirim lagi membuat Dito makin malu.',
        m3: 'Stiker yang sama dikirim berulang. Ini mempermalukan Dito.',
      },
      ok: { m0: 'Pesan biasa tentang buku gambar. Aman.' },
    },
    challenge: {
      type: 'reply',
      prompt: 'Sebagai teman sekelas di grup, kalimat mana yang tepat untuk menghentikan ejekan stiker itu?',
      sender: 'Raka',
      incoming: 'Wkwkwk kirim lagi dong stikernya!',
      choices: [
        { id: 'c1', text: 'Hahaha iya lucu banget, simpan ah!', safe: false, feedback: 'Ikut tertawa hanya membuat Dito semakin sedih dan terpojok.' },
        { id: 'c2', text: 'Teman-teman, jangan pakai foto Dito jadi stiker tanpa izin ya. Kasihan Dito.', safe: true, feedback: 'Hebat! Menegur dengan sopan dan membela Dito bisa menghentikan ejekan.' },
        { id: 'c3', text: 'Biarin aja, balas pakai foto muka Raka juga!', safe: false, feedback: 'Membalas dengan menyebar foto teman lain justru menambah masalah baru.' },
      ],
    },
    question: 'Jika kamu menjadi anggota grup tersebut, apa yang sebaiknya dilakukan?',
    options: opts(['Ikut mengirim stiker agar dianggap lucu.', 'Menyimpan stiker untuk digunakan nanti.', 'Tidak ikut menyebarkan, mendukung Dito, dan melaporkan kejadian kepada guru.', 'Membuat stiker balasan dari foto teman lain.']),
    correctOptionId: 'c',
    explanation: 'Yang lucu bagi satu orang bisa menyakitkan bagi orang lain. Dito tidak diminta izin, jadi lebih baik jangan ikut menyebarkan dan bantu dia.',
    lesson: 'Mengubah dan menyebarkan foto orang lain untuk mempermalukannya bukanlah candaan yang baik.',
  },
  {
    id: 'cyb-04', category: 'cyberbullying', title: 'Komentar Berulang', difficulty: 2, xp: 15,
    story: 'Setiap kali Lala mengirim pesan di grup kelas, ada dua teman yang selalu membalas dengan kata-kata seperti "Sok pintar!" dan "Diam saja!". Hal tersebut sudah terjadi selama beberapa hari.',
    visual: {
      type: 'chat',
      props: {
        title: 'Grup Kelas 6A',
        subtitle: '15 anggota',
        messages: [
          {
            side: 'in',
            sender: 'Lala',
            text: 'Besok ada PR Matematika halaman 12, ya!',
            time: '18.00',
          },
          { side: 'in', sender: 'Tegar', text: 'Sok pintar!', time: '18.01' },
          { side: 'in', sender: 'Vina', text: 'Diam saja!', time: '18.01' },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh balasan yang menyakiti Lala.',
      danger: {
        m1: 'Pesan Lala baik, tetapi dibalas ejekan. Ini perundungan.',
        m2: 'Menyuruh Lala diam. Apalagi kalau terjadi berulang kali.',
      },
      ok: { m0: 'Pesan Lala hanya memberi tahu PR. Tidak ada yang salah.' },
    },
    question: 'Apa yang sebaiknya Lala lakukan?',
    options: opts(['Membalas semua komentar dengan kata-kata kasar.', 'Keluar dari semua grup kelas tanpa memberi tahu siapa pun.', 'Menyimpan bukti percakapan dan meminta bantuan guru atau orang tua.', 'Membiarkan karena mungkin mereka hanya bercanda.']),
    correctOptionId: 'c',
    explanation: 'Ejekan yang terjadi berulang kali bukan candaan lagi. Bukti percakapan membantu guru dan orang tua memahami apa yang terjadi.',
    lesson: 'Ejekan yang dilakukan berulang kali dan membuat seseorang merasa tertekan harus ditangani.',
  },
  {
    id: 'cyb-05', category: 'cyberbullying', title: 'Akun Palsu', difficulty: 2, xp: 15,
    story: 'Tiba-tiba muncul akun media sosial menggunakan nama dan foto Arman. Akun tersebut mengunggah komentar buruk tentang teman-teman sekelasnya. Padahal, Arman tidak pernah membuat akun itu.',
    visual: { type: 'social', props: {
      post: { author: 'Arman', note: 'Akun baru, baru dibuat hari ini', time: '30 menit yang lalu', text: 'Teman-teman sekelasku itu aneh semua, aku nggak suka mereka.', likes: 3 },
      comments: [
        { author: 'Lia', time: '20 mnt', text: 'Kok kamu jahat banget sih, Man?' },
        { author: 'Tari', time: '15 mnt', text: 'Aku sakit hati baca ini.' },
      ],
    } },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh bagian yang menunjukkan ini akun palsu.',
      danger: {
        author: 'Memakai nama dan foto Arman, padahal bukan Arman yang membuatnya.',
        note: 'Akun yang baru dibuat hari ini. Mencurigakan.',
        post: 'Isinya menjelek-jelekkan teman sekelas. Ini merugikan Arman dan teman-temannya.',
      },
      ok: {
        c0: 'Lia bingung dengan akun ini. Wajar sekali.',
        c1: 'Tari sakit hati. Perasaannya wajar.',
        likes: 'Sedikit suka. Tetapi masalahnya ada pada isinya.',
      },
    },
    challenge: {
      type: 'order',
      prompt: 'Urutkan 3 langkah menangani akun palsu yang memakai nama Arman:',
      steps: [
        { id: 'p2', text: 'Laporkan akun palsu tersebut lewat fitur lapor aplikasi', order: 2 },
        { id: 'p3', text: 'Minta bantuan orang tua atau guru untuk menjelaskan ke teman sekelas', order: 3 },
        { id: 'p1', text: 'Ambil tangkapan layar (screenshot) akun palsu sebagai bukti', order: 1 },
      ],
    },
    question: 'Apa langkah yang paling tepat?',
    options: opts(['Mengaku bahwa akun tersebut miliknya.', 'Membuat akun palsu untuk membalas.', 'Mengambil tangkapan layar, melaporkan akun tersebut, dan meminta bantuan orang tua atau guru.', 'Meminta teman-teman menyerang akun tersebut.']),
    correctOptionId: 'c',
    explanation: 'Akun palsu itu bukan buatan Arman, jadi ia tidak perlu mengaku. Tangkapan layar dan laporan membantu agar akun itu dihapus, dan orang dewasa bisa membantu menjelaskan ke teman-teman.',
    lesson: 'Menggunakan identitas orang lain untuk menyebarkan hal buruk merupakan tindakan yang merugikan.',
  },
  {
    id: 'cyb-06', category: 'cyberbullying', title: 'Video Diedit untuk Mempermalukan', difficulty: 2, xp: 15,
    story: 'Video Mila saat terjatuh ketika olahraga diedit dengan tambahan suara lucu. Video itu kemudian disebarkan ke grup kelas dan ditonton banyak siswa.',
    visual: { type: 'social', props: {
      post: { author: 'Kelas6A_Lucu', time: '2 jam yang lalu', text: 'Lihat Mila jatuh, kocak banget!', image: 'video', likes: 87 },
      comments: [
        { author: 'Bagas', time: '1 jam', text: 'Wkwkwk sebar ke grup lain dong!' },
        { author: 'Putri', time: '40 mnt', text: 'Aku sudah kirim ke teman-temanku.' },
      ],
    } },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh bagian yang mempermalukan Mila.',
      danger: {
        post: 'Menertawakan Mila yang terjatuh. Itu bukan candaan yang baik.',
        image: 'Video diedit dengan suara lucu hanya untuk mempermalukan Mila.',
        c0: 'Mengajak menyebarkan video ke grup lain. Jangan ikut!',
        c1: 'Ikut meneruskan video. Makin banyak yang tahu, makin malu Mila.',
      },
      ok: { likes: 'Jumlah suka hanya angka. Yang berbahaya adalah isinya.' },
    },
    question: 'Apa tindakan terbaik jika kamu menerima video tersebut?',
    options: opts(['Meneruskannya karena videonya lucu.', 'Menyimpannya untuk ditertawakan bersama teman.', 'Tidak menyebarkan video, memberi dukungan kepada Mila, dan melaporkan penyebarannya kepada guru.', 'Mengedit video lain agar semua orang ikut tertawa.']),
    correctOptionId: 'c',
    explanation: 'Mila jatuh itu kecelakaan, dan kini ia dipermalukan di depan banyak orang. Setiap kali video diteruskan, rasa malunya makin besar.',
    lesson: 'Konten yang mempermalukan seseorang tidak boleh disebarkan hanya karena dianggap lucu.',
  },
  {
    id: 'cyb-07', category: 'cyberbullying', title: 'Ancaman di Game Online', difficulty: 3, xp: 20,
    story: 'Saat bermain game online, seorang pemain marah karena kalah. Ia mengirim pesan kepada Beni, "Kalau kamu tidak memberikan item langka milikmu, aku akan terus mengganggumu setiap kali bermain!"',
    visual: {
      type: 'gamechat',
      props: {
        game: 'Arena Pahlawan',
        status: 'Ronde 3 selesai',
        lines: [
          { type: 'system', text: 'Tim Biru kalah. Pertandingan berakhir.' },
          {
            type: 'private',
            player: 'RajaBoss77',
            level: 40,
            text: 'Kalau kamu tidak memberikan item langka milikmu,',
          },
          {
            type: 'private',
            player: 'RajaBoss77',
            level: 40,
            text: 'aku akan terus mengganggumu setiap kali bermain!',
          },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh pesan yang mengancam Beni.',
      danger: {
        l1: 'Meminta item dengan paksaan. Itu pemerasan.',
        l2: 'Mengancam akan terus mengganggu. Ancaman di game tetap ancaman!',
      },
      ok: { l0: 'Pemberitahuan biasa dari game. Tidak berbahaya.' },
    },
    challenge: {
      type: 'reply',
      prompt: 'Saat pemain lain mengancam seperti itu, respons apa yang paling aman bagi Beni?',
      sender: 'RajaBoss77',
      incoming: 'Kalau kamu tidak memberikan item langka milikmu, aku akan terus mengganggumu!',
      choices: [
        { id: 'g1', text: 'Oke deh ini itemku, asal jangan ganggu aku lagi.', safe: false, feedback: 'Memberikan item hanya membuat pelaku makin sering memerasmu.' },
        { id: 'g2', text: '(Tidak membalas ancaman, screenshot, blokir & laporkan pemain, lalu cerita ke orang tua)', safe: true, feedback: 'Tepat! Kamu tidak perlu menuruti ancaman siapa pun di game.' },
        { id: 'g3', text: 'Awas ya, nanti aku balas ganggu kamu juga!', safe: false, feedback: 'Membalas ancaman membuat pertengkaran makin panjang.' },
      ],
    },
    question: 'Apa tindakan yang sebaiknya dilakukan Beni?',
    options: opts(['Memberikan item agar tidak diganggu.', 'Membalas ancaman dengan ancaman.', 'Menyimpan bukti, memblokir dan melaporkan pemain tersebut, serta bercerita kepada orang tua.', 'Mencari identitas asli pemain tersebut.']),
    correctOptionId: 'c',
    explanation: 'Ancaman di game tetap ancaman. Bukti, blokir, dan laporan membuat pemain itu bisa ditindak, dan orang tuamu bisa membantumu merasa aman.',
    lesson: 'Ancaman di dunia game tetap harus dianggap serius.',
  },
  {
    id: 'cyb-08', category: 'cyberbullying', title: 'Teman Ikut Menyebarkan Hinaan', difficulty: 3, xp: 20,
    story: 'Di grup kelas, beberapa siswa mengejek warna kulit dan penampilan Fina. Ada siswa lain yang sebenarnya tidak ikut mengejek, tetapi terus memberikan emoji tertawa dan meneruskan pesan tersebut.',
    visual: {
      type: 'chat',
      props: {
        title: 'Grup Kelas 6A',
        subtitle: '15 anggota',
        messages: [
          { side: 'in', sender: 'Rani', text: 'Besok ulangan IPA, ya.', time: '14.08' },
          {
            side: 'in',
            sender: 'Dani',
            text: 'Lihat penampilan Fina, aneh banget ya!',
            time: '14.10',
          },
          { side: 'in', sender: 'Ayu', text: '😂😂😂', time: '14.11' },
          { side: 'in', sender: 'Ayu', text: 'Pesan Dani diteruskan ke grup lain', time: '14.12' },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh pesan yang ikut menyakiti Fina.',
      danger: {
        m1: 'Mengejek penampilan Fina. Ini perundungan.',
        m2: 'Menertawakan hinaan membuatnya makin parah, walau tidak ikut mengejek.',
        m3: 'Meneruskan hinaan membuatnya menyebar ke banyak orang.',
      },
      ok: { m0: 'Pesan biasa tentang ulangan. Aman.' },
    },
    challenge: {
      type: 'checklist',
      prompt: 'Pilih 3 sikap Penonton yang Peduli (Upstander) untuk membantu Fina:',
      items: [
        { id: 'u1', text: 'Tidak ikut memberi emoji tertawa dan tidak meneruskan pesan hinaan', correct: true },
        { id: 'u2', text: 'Menghubungi Fina untuk menyemangati dan menemaninya', correct: true },
        { id: 'u3', text: 'Meneruskan pesan ke grup lain supaya teman tahu siapa yang jahat', correct: false },
        { id: 'u4', text: 'Melaporkan perundungan di grup tersebut kepada guru atau wali kelas', correct: true },
      ],
    },
    question: 'Apa yang sebaiknya dilakukan oleh siswa yang hanya menjadi penonton?',
    options: opts(['Tetap tertawa agar tidak menjadi sasaran.', 'Ikut mengejek agar diterima kelompok.', 'Berhenti ikut menyebarkan, memberi dukungan kepada Fina, dan melaporkan kejadian kepada orang dewasa.', 'Keluar dari grup dan tidak peduli.']),
    correctOptionId: 'c',
    explanation: 'Emoji tertawa dan meneruskan pesan membuat hinaan makin menyebar, walau kamu tidak mengejek langsung. Satu orang yang berhenti dan mendukung Fina sudah sangat berarti.',
    lesson: 'Penonton juga bisa berperan menghentikan perundungan dengan tidak ikut menyebarkan dan memberikan dukungan.',
  },
  {
    id: 'cyb-09', category: 'cyberbullying', title: 'Dipaksa Mengirim Foto', difficulty: 3, xp: 20,
    story: 'Seseorang yang awalnya dikenal sebagai teman bermain online meminta foto pribadi kepada Tia. Ketika Tia menolak, orang tersebut mengancam akan menyebarkan foto lama yang pernah dikirim Tia.',
    visual: {
      type: 'chat',
      props: {
        title: 'Teman Main Online',
        subtitle: 'terakhir dilihat 21.40',
        messages: [
          { side: 'in', text: 'Kirim foto pribadimu dong.', time: '21.38' },
          { side: 'out', text: 'Nggak mau.', time: '21.39' },
          {
            side: 'in',
            text: 'Kalau nggak mau, foto lama yang pernah kamu kirim aku sebarin ya!',
            time: '21.40',
          },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh pesan yang berbahaya.',
      danger: {
        m0: 'Meminta foto pribadi. Tidak boleh dituruti.',
        m2: 'Mengancam menyebarkan foto. Ancaman seperti ini harus dilaporkan ke orang dewasa.',
      },
      ok: { m1: 'Menolak itu benar dan berani. Kamu tidak salah.' },
    },
    challenge: {
      type: 'order',
      prompt: 'Urutkan 3 langkah perlindungan diri paling aman untuk Tia:',
      steps: [
        { id: 't3', text: 'Segera ceritakan ke orang tua atau guru yang dipercaya untuk mendapat perlindungan', order: 3 },
        { id: 't1', text: 'Berhenti membalas dan jangan pernah mengirim foto lagi', order: 1 },
        { id: 't2', text: 'Simpan bukti chat ancaman jika aman, lalu blokir dan laporkan akun tersebut', order: 2 },
      ],
    },
    question: 'Apa tindakan paling aman yang harus dilakukan Tia?',
    options: opts(['Mengirim foto baru agar orang tersebut berhenti.', 'Meminta maaf dan mengikuti semua permintaannya.', 'Tidak mengirim foto lagi, menyimpan bukti jika aman, memblokir dan melaporkan akun, lalu segera meminta bantuan orang dewasa yang dipercaya.', 'Menghapus semua bukti dan merahasiakannya.']),
    correctOptionId: 'c',
    explanation: 'Yang salah adalah orang yang mengancam, bukan Tia. Menuruti permintaannya hanya membuat ancaman berlanjut. Segera ceritakan kepada orang dewasa yang kamu percaya.',
    lesson: 'Jangan menuruti ancaman. Anak yang mengalami hal ini tidak bersalah dan harus segera mendapat perlindungan orang dewasa.',
  },
  {
    id: 'cyb-10', category: 'cyberbullying', title: 'Perundungan yang Menyebar Luas', difficulty: 3, xp: 20,
    story: 'Foto Damar tersebar di beberapa grup sekolah dengan tulisan yang menghina. Semakin banyak siswa ikut berkomentar dan membagikan foto tersebut. Damar mulai takut masuk sekolah dan tidak berani menggunakan HP.',
    visual: {
      type: 'chat',
      props: {
        title: 'Grup Angkatan 6',
        subtitle: '48 anggota',
        messages: [
          { side: 'in', sender: 'Tari', text: 'Besok upacara jangan telat ya.', time: '12.28' },
          {
            side: 'in',
            sender: 'Ilham',
            text: 'Foto Damar dengan tulisan yang menghinanya',
            time: '12.30',
          },
          { side: 'in', sender: 'Citra', text: 'Wkwkwk, sebar ke grup kelas lain!', time: '12.31' },
          { side: 'in', sender: 'Yoga', text: 'Sudah kukirim ke tiga grup.', time: '12.33' },
        ],
      },
    },
    // Mode Selidiki: bagian visual yang bisa disentuh anak. danger = tanda bahaya, ok = bagian aman.
    investigate: {
      prompt: 'Sentuh pesan yang menyakiti Damar.',
      danger: {
        m1: 'Foto Damar dipakai untuk menghinanya di depan banyak orang.',
        m2: 'Mengajak menyebarkan membuat perundungannya meluas.',
        m3: 'Ikut meneruskan ke grup-grup lain. Jangan ditiru!',
      },
      ok: { m0: 'Pesan biasa tentang upacara. Aman.' },
    },
    question: 'Jika kamu adalah teman Damar, tindakan mana yang paling tepat?',
    options: opts(['Mengabaikan karena bukan urusanmu.', 'Meminta Damar membalas semua orang yang mengejeknya.', 'Memberikan dukungan kepada Damar, tidak ikut menyebarkan konten, membantu menyimpan bukti, dan mengajak Damar melapor kepada guru serta orang tua.', 'Membuat unggahan baru untuk mempermalukan para pelaku.']),
    correctOptionId: 'c',
    explanation: 'Damar tidak bisa menghentikan ini sendirian. Dukungan temannya, bukti yang disimpan, dan bantuan guru serta orang tua adalah kombinasi yang paling menolong.',
    lesson: 'Perundungan yang menyebar luas membutuhkan bantuan orang dewasa dan pihak sekolah. Korban tidak harus menghadapinya sendirian.',
  },
]
