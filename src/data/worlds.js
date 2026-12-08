import { securityCases } from './securityCases'
import { cyberbullyingCases } from './cyberbullyingCases'
import { digitalEthicsCases } from './digitalEthicsCases'

export const DIFFICULTY = {
  1: { label: 'Mudah', hint: 'Mengenali bahaya' },
  2: { label: 'Sedang', hint: 'Melindungi diri' },
  3: { label: 'Sulit', hint: 'Menghadapi situasi serius' },
}

export const worlds = [
  {
    id: 'security', title: 'Keamanan Digital', tone: 'brand', button: 'secondary',
    description: 'Lindungi data pribadimu dan jaga jejak digitalmu.',
    cases: securityCases,
  },
  {
    id: 'cyberbullying', title: 'Cyberbullying', tone: 'grape', button: 'purple',
    description: 'Kenali perundungan online, lawan dengan cara yang aman, dan bantu temanmu.',
    cases: cyberbullyingCases,
  },
  {
    id: 'ethics', title: 'Anti-Hoaks & Etika', tone: 'emerald', button: 'mint',
    description: 'Saring berita sebelum berbagi, hargai karya teman, dan bijak menjaga jejak digital.',
    cases: digitalEthicsCases,
  },
]
export const getWorld = (id) => worlds.find((w) => w.id === id)
export const allCases = worlds.flatMap((w) => w.cases)
export const getCase = (id) => allCases.find((c) => c.id === id)
