// Pembantu penulisan data kasus: pilihan A–D cukup ditulis sebagai daftar teks (urutan sesuai materi).
export const opts = (texts) => texts.map((text, i) => ({ id: 'abcd'[i], text }))
