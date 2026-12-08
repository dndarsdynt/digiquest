// Acak yang stabil per kasus: urutan pilihan tidak berubah saat halaman dirender ulang, dan kunci jawaban tetap lewat id.
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
export function seededShuffle(list, seed) {
  let t = hash(seed)
  const rand = () => ((t = (t + 0x6d2b79f5) >>> 0), (Math.imul(t ^ (t >>> 15), t | 1) ^ (t + Math.imul(t ^ (t >>> 7), t | 61))) >>> 0) / 4294967296
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

/**
 * Susun pilihan agar jawaban benar tersebar merata di posisi A–D antar kasus:
 * posisi kunci ditentukan dari nomor kasus, pilihan lain diacak stabil.
 */
export function arrangeOptions(options, correctId, caseId) {
  const n = parseInt(caseId.slice(-2), 10) + (caseId.startsWith('cyb') ? 2 : 0)
  const target = n % options.length
  const others = seededShuffle(options.filter((o) => o.id !== correctId), caseId)
  others.splice(target, 0, options.find((o) => o.id === correctId))
  return others
}
