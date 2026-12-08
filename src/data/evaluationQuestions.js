// Soal Pre-Test dan Post-Test (9 soal mencakup 3 dunia) untuk mengukur pemahaman siswa.
export const evaluationQuestions = [
  {
    id: 'eval-1', world: 'Keamanan Digital',
    question: 'Kamu mendapat pesan dari nomor asing: "Selamat dapat HP gratis! Klik link ini dan tulis alamat rumahmu." Apa yang paling aman dilakukan?',
    options: [
      { id: 'a', text: 'Mengisi alamat agar hadiah cepat dikirim' },
      { id: 'b', text: 'Mengabaikan pesan, tidak mengeklik link, dan memberi tahu orang tua' },
      { id: 'c', text: 'Membagikan link tersebut ke grup kelas' },
    ],
    correctId: 'b',
  },
  {
    id: 'eval-2', world: 'Keamanan Digital',
    question: 'Seseorang mengaku petugas game meminta kode OTP yang baru masuk ke SMS HP-mu. Apa jawabanmu?',
    options: [
      { id: 'a', text: 'Menolak memberikan kode OTP dan meminta bantuan orang tua' },
      { id: 'b', text: 'Mengirim screenshot SMS-nya supaya cepat beres' },
      { id: 'c', text: 'Memberikan kodenya jika dia tahu nama gamenya' },
    ],
    correctId: 'a',
  },
  {
    id: 'eval-3', world: 'Keamanan Digital',
    question: 'Manakah contoh password yang paling aman untuk akunmu?',
    options: [
      { id: 'a', text: '12345678' },
      { id: 'b', text: 'Nama sendiri dan tanggal lahir' },
      { id: 'c', text: 'Kombinasi kata acak, huruf besar, angka, dan simbol yang tidak dibagikan ke siapa pun' },
    ],
    correctId: 'c',
  },
  {
    id: 'eval-4', world: 'Cyberbullying',
    question: 'Jika ada teman yang mengejek gambarmu di kolom komentar media sosial, tindakan yang paling tepat adalah...',
    options: [
      { id: 'a', text: 'Membalas dengan ejekan yang lebih kasar' },
      { id: 'b', text: 'Tidak membalas dengan hinaan, menyimpan bukti jika perlu, dan bercerita ke orang dewasa yang dipercaya' },
      { id: 'c', text: 'Membuat akun palsu untuk menyerang balik' },
    ],
    correctId: 'b',
  },
  {
    id: 'eval-5', world: 'Cyberbullying',
    question: 'Di grup kelas ada video teman yang terjatuh dan diedit lucu agar ditertawakan. Jika kamu melihatnya, apa yang harus dilakukan?',
    options: [
      { id: 'a', text: 'Tidak ikut menyebarkan, mendukung teman yang dirundung, dan melapor ke guru' },
      { id: 'b', text: 'Memberi emoji tertawa saja karena hanya bercanda' },
      { id: 'c', text: 'Meneruskan video ke grup lain' },
    ],
    correctId: 'a',
  },
  {
    id: 'eval-6', world: 'Cyberbullying',
    question: 'Tiba-tiba ada akun palsu memakai nama dan fotomu untuk menghina teman. Langkah terbaik adalah...',
    options: [
      { id: 'a', text: 'Mengaku bahwa itu akunmu agar masalah cepat selesai' },
      { id: 'b', text: 'Mengambil tangkapan layar, melaporkan akun palsu, dan meminta bantuan orang tua atau guru' },
      { id: 'c', text: 'Diam saja dan menghapus akunmu sendiri' },
    ],
    correctId: 'b',
  },
  {
    id: 'eval-7', world: 'Anti-Hoaks & Etika',
    question: 'Beredar pesan di grup: "Sekolah libur seminggu mulai besok, sebarkan ke 10 grup!" dari situs yang tidak jelas. Apa sikap yang benar?',
    options: [
      { id: 'a', text: 'Langsung meneruskan ke teman sekelas supaya tidak ketinggalan' },
      { id: 'b', text: 'Mengecek kebenaran berita ke sumber resmi sekolah atau bertanya pada orang tua/guru' },
      { id: 'c', text: 'Percaya saja karena judulnya memakai huruf besar semua' },
    ],
    correctId: 'b',
  },
  {
    id: 'eval-8', world: 'Anti-Hoaks & Etika',
    question: 'Jika kamu ingin membagikan ulang gambar komik buatan temanmu di internet, apa yang harus kamu lakukan?',
    options: [
      { id: 'a', text: 'Meminta izin dulu dan mencantumkan nama pembuat aslinya' },
      { id: 'b', text: 'Menghapus nama pembuatnya agar terlihat seperti karyamu' },
      { id: 'c', text: 'Langsung mengunggah tanpa izin karena sudah ada di internet' },
    ],
    correctId: 'a',
  },
  {
    id: 'eval-9', world: 'Anti-Hoaks & Etika',
    question: 'Mengapa kita tidak boleh menulis komentar kasar meskipun nanti bisa dihapus?',
    options: [
      { id: 'a', text: 'Karena komentar yang sudah diunggah bisa di-screenshot orang lain dan menjadi jejak digital' },
      { id: 'b', text: 'Karena tombol hapus hanya bekerja di malam hari' },
      { id: 'c', text: 'Sebenarnya tidak masalah asal dihapus dalam 1 jam' },
    ],
    correctId: 'a',
  },
]
