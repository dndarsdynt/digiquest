import { securityCases } from './securityCases.js'
import { cyberbullyingCases } from './cyberbullyingCases.js'
import { digitalEthicsCases } from './digitalEthicsCases.js'

// Badge dan syarat mendapatkannya. check(state) menerima { xp, completed, badges, preTest, postTest }.
// Badge yang sudah didapat tidak pernah dicabut.
const all = (cases, done) => cases.every((c) => done[c.id])
const allCases = [...securityCases, ...cyberbullyingCases, ...digitalEthicsCases]

export const badges = [
  {
    id: 'digital-explorer', title: 'Digital Explorer', icon: 'compass',
    description: 'Selesaikan misi pertamamu.',
    check: ({ completed }) => Object.keys(completed).length >= 1,
  },
  {
    id: 'pantang-menyerah', title: 'Pantang Menyerah', icon: 'sprout',
    description: 'Selesaikan misi setelah mencoba lagi. Belajar dari salah itu hebat!',
    check: ({ completed }) => Object.values(completed).some((r) => (r.tries ?? 1) >= 2),
  },
  {
    id: 'detektif-cilik', title: 'Detektif Cilik', icon: 'search',
    description: 'Raih Bonus Detektif di minimal 5 misi dengan Mode Selidiki.',
    check: ({ completed }) => Object.values(completed).filter((r) => r.bonus).length >= 5,
  },
  {
    id: 'bintang-terang', title: 'Bintang Terang', icon: 'sparkles',
    description: 'Dapat 3 bintang di 5 misi.',
    check: ({ completed }) => Object.values(completed).filter((r) => r.stars === 3).length >= 5,
  },
  {
    id: 'penjaga-akun', title: 'Penjaga Akun', icon: 'key',
    description: 'Selesaikan semua misi Keamanan Digital.',
    check: ({ completed }) => all(securityCases, completed),
  },
  {
    id: 'teman-baik', title: 'Teman Baik', icon: 'heart',
    description: 'Selesaikan semua misi Cyberbullying.',
    check: ({ completed }) => all(cyberbullyingCases, completed),
  },
  {
    id: 'penjaga-etika', title: 'Penjaga Etika', icon: 'newspaper',
    description: 'Selesaikan semua misi Anti-Hoaks & Etika.',
    check: ({ completed }) => all(digitalEthicsCases, completed),
  },
  {
    id: 'pembelajar-tangguh', title: 'Pembelajar Tangguh', icon: 'award',
    description: 'Selesaikan Pre-Test dan Post-Test untuk mengukur belajarmu.',
    check: ({ preTest, postTest }) => !!preTest && !!postTest,
  },
  {
    id: 'digital-hero', title: 'Digital Hero', icon: 'crown',
    description: `Selesaikan semua ${allCases.length} misi di seluruh dunia.`,
    check: ({ completed }) => all(allCases, completed),
  },
]
export const getBadge = (id) => badges.find((b) => b.id === id)
