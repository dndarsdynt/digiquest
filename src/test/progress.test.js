import { beforeEach, describe, expect, it } from 'vitest'
import { calcStars, calcXp } from '../utils/xp'
import { missionStatus, worldStats } from '../utils/missions'
import { worlds } from '../data/worlds'
import {
  reloadProgressFromStorage,
  resetProgress,
  completeMission,
  completeBonus,
  saveEvaluation,
  createProfile,
  switchProfile,
  deleteProfile,
  exportActiveProgress,
  importActiveProgress,
} from '../hooks/useProgress'

describe('Logika XP, Misi, Multi-Profil, dan Ekspor/Impor', () => {
  beforeEach(() => {
    localStorage.clear()
    reloadProgressFromStorage()
    resetProgress()
  })

  it('menghitung bintang dan XP tanpa pernah memberi hasil nol', () => {
    expect(calcStars(1)).toBe(3)
    expect(calcStars(2)).toBe(2)
    expect(calcStars(4)).toBe(1)
    expect(calcXp(10, 1)).toBe(10)
    expect(calcXp(20, 2)).toBe(15)
    expect(calcXp(20, 3)).toBe(10)
  })

  it('membuka misi berikutnya setelah misi sebelumnya selesai', () => {
    const cases = worlds[0].cases
    expect(missionStatus(cases, 0, {})).toBe('open')
    expect(missionStatus(cases, 1, {})).toBe('locked')

    const doneMap = { [cases[0].id]: { stars: 2, xp: 8 } }
    expect(missionStatus(cases, 0, doneMap)).toBe('done')
    expect(missionStatus(cases, 1, doneMap)).toBe('open')
    expect(worldStats(worlds[0], doneMap)).toMatchObject({ done: 1, total: 10, xp: 8, nextIndex: 1 })
  })

  it('menyimpan skor terbaik saat replay dan mencegah XP bonus ganda', () => {
    const first = completeMission('sec-01', 2, 8, 2)
    expect(first.gainedXp).toBe(8)
    expect(first.newBadges).toContain('digital-explorer')
    expect(first.newBadges).toContain('pantang-menyerah')

    // Mainkan lagi dengan hasil sempurna -> hanya selisih XP (10 - 8 = 2) yang bertambah
    const replay = completeMission('sec-01', 3, 10, 1)
    expect(replay.gainedXp).toBe(2)

    // Bonus detektif hanya sekali per misi
    expect(completeBonus('sec-01', 5)).toBe(5)
    expect(completeBonus('sec-01', 5)).toBe(0)
  })

  it('memberikan badge Pembelajar Tangguh saat Pre-Test dan Post-Test selesai', () => {
    const b1 = saveEvaluation('preTest', { score: 5, total: 9, dateISO: '2026-12-01' })
    expect(b1).not.toContain('pembelajar-tangguh')

    const b2 = saveEvaluation('postTest', { score: 8, total: 9, dateISO: '2026-12-03' })
    expect(b2).toContain('pembelajar-tangguh')
  })

  it('mendukung multi-slot profil dan ekspor/impor progres JSON', () => {
    completeMission('sec-01', 3, 10, 1)
    const exported = exportActiveProgress()

    const slot2Id = createProfile('Kelompok B')
    switchProfile(slot2Id)
    const importedOk = importActiveProgress(exported)
    expect(importedOk).toEqual({ ok: true })
    expect(importActiveProgress('bukan json')).toMatchObject({ ok: false })

    deleteProfile(slot2Id)
  })
})
