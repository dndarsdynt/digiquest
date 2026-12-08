import { useSyncExternalStore } from 'react'
import { loadJSON, saveJSON } from '../utils/storage'
import { badges } from '../data/badges.js'

// Data progres disimpan per slot profil lokal anonim (tanpa data pribadi seperti nama asli/HP/email).
const LEGACY_KEY = 'digiquest-progress'
const PROFILES_KEY = 'digiquest-profiles-v1'
const EMPTY_DATA = () => ({ xp: 0, completed: {}, badges: [], preTest: null, postTest: null })

function createDefaultStore() {
  const legacy = loadJSON(LEGACY_KEY, null)
  const initialData = legacy && typeof legacy === 'object'
    ? { ...EMPTY_DATA(), ...legacy }
    : EMPTY_DATA()
  return {
    activeId: 'slot-1',
    profiles: [
      { id: 'slot-1', label: 'Explorer 1', data: initialData },
    ],
  }
}

function loadStore() {
  const raw = loadJSON(PROFILES_KEY, null)
  if (raw && Array.isArray(raw.profiles) && raw.profiles.length > 0) {
    const activeExists = raw.profiles.some((p) => p.id === raw.activeId)
    return {
      activeId: activeExists ? raw.activeId : raw.profiles[0].id,
      profiles: raw.profiles.map((p) => ({
        id: p.id,
        label: p.label || 'Explorer',
        data: { ...EMPTY_DATA(), ...(p.data || {}) },
      })),
    }
  }
  const initial = createDefaultStore()
  saveJSON(PROFILES_KEY, initial)
  return initial
}

let store = loadStore()
const listeners = new Set()
const emit = () => {
  saveJSON(PROFILES_KEY, store)
  listeners.forEach((l) => l())
}
const subscribe = (fn) => (listeners.add(fn), () => listeners.delete(fn))
const getStoreSnapshot = () => store

function activeProfile(s = store) {
  return s.profiles.find((p) => p.id === s.activeId) ?? s.profiles[0]
}

const getSnapshot = () => activeProfile(store).data

export function reloadProgressFromStorage() {
  store = loadStore()
  listeners.forEach((l) => l())
}

export function updateProgress(updater) {
  const cur = activeProfile(store)
  const nextData = updater(cur.data)
  store = {
    ...store,
    profiles: store.profiles.map((p) => (p.id === cur.id ? { ...p, data: nextData } : p)),
  }
  emit()
}

export const resetProgress = () => updateProgress(() => EMPTY_DATA())

export function useProgress() {
  return useSyncExternalStore(subscribe, getSnapshot)
}

export function useProfiles() {
  return useSyncExternalStore(subscribe, getStoreSnapshot)
}

export function switchProfile(id) {
  if (!store.profiles.some((p) => p.id === id)) return
  store = { ...store, activeId: id }
  emit()
}

export function createProfile(label) {
  const clean = (label ?? '').trim().slice(0, 24) || `Explorer ${store.profiles.length + 1}`
  const id = `slot-${Date.now().toString(36)}`
  store = {
    activeId: id,
    profiles: [...store.profiles, { id, label: clean, data: EMPTY_DATA() }],
  }
  emit()
  return id
}

export function renameProfile(id, label) {
  const clean = (label ?? '').trim().slice(0, 24)
  if (!clean) return
  store = {
    ...store,
    profiles: store.profiles.map((p) => (p.id === id ? { ...p, label: clean } : p)),
  }
  emit()
}

export function deleteProfile(id) {
  if (store.profiles.length <= 1) return
  const nextProfiles = store.profiles.filter((p) => p.id !== id)
  store = {
    activeId: store.activeId === id ? nextProfiles[0].id : store.activeId,
    profiles: nextProfiles,
  }
  emit()
}

function awardBadges(nextData, prevBadges) {
  const newBadges = badges.filter((b) => !prevBadges.includes(b.id) && b.check(nextData)).map((b) => b.id)
  return {
    newBadges,
    data: { ...nextData, badges: [...prevBadges, ...newBadges] },
  }
}

/**
 * Catat misi selesai. Hasil terbaik disimpan, XP tidak pernah dihitung dua kali untuk misi yang sama.
 * Mengembalikan { gainedXp, newBadges } untuk ditampilkan di halaman hasil.
 */
export function completeMission(caseId, stars, xp, tries = 1) {
  let gainedXp = 0
  let newBadges = []
  updateProgress((s) => {
    const old = s.completed[caseId]
    const best = {
      ...old,
      stars: Math.max(old?.stars ?? 0, stars),
      xp: Math.max(old?.xp ?? 0, xp),
      tries: Math.min(old?.tries ?? tries, tries),
    }
    gainedXp = best.xp - (old?.xp ?? 0)
    const next = { ...s, xp: s.xp + gainedXp, completed: { ...s.completed, [caseId]: best } }
    const awarded = awardBadges(next, s.badges)
    newBadges = awarded.newBadges
    return awarded.data
  })
  return { gainedXp, newBadges }
}

/** XP tantangan bonus: hanya sekali per misi. Mengembalikan XP yang didapat (0 jika sudah pernah). */
export function completeBonus(caseId, xp) {
  let gained = 0
  updateProgress((s) => {
    const old = s.completed[caseId]
    if (!old || old.bonus) return s
    gained = xp
    const next = { ...s, xp: s.xp + xp, completed: { ...s.completed, [caseId]: { ...old, bonus: true } } }
    return awardBadges(next, s.badges).data
  })
  return gained
}

/** Simpan hasil Pre-Test atau Post-Test pada profil aktif. */
export function saveEvaluation(kind, result) {
  if (kind !== 'preTest' && kind !== 'postTest') return []
  let newBadges = []
  updateProgress((s) => {
    const next = { ...s, [kind]: result }
    const awarded = awardBadges(next, s.badges)
    newBadges = awarded.newBadges
    return awarded.data
  })
  return newBadges
}

/** Ekspor progres profil aktif menjadi string JSON. */
export function exportActiveProgress() {
  const cur = activeProfile(store)
  return JSON.stringify({ app: 'digiquest', version: 1, label: cur.label, data: cur.data }, null, 2)
}

/** Impor progres dari JSON ke profil aktif. Mengembalikan { ok, error? }. */
export function importActiveProgress(rawText) {
  try {
    const parsed = JSON.parse(rawText)
    const payload = parsed?.app === 'digiquest' && parsed.data ? parsed.data : parsed
    if (!payload || typeof payload !== 'object' || typeof payload.xp !== 'number' || typeof payload.completed !== 'object') {
      return { ok: false, error: 'Format data progres tidak valid.' }
    }
    const sanitized = {
      xp: Math.max(0, Math.floor(payload.xp)),
      completed: payload.completed ?? {},
      badges: Array.isArray(payload.badges) ? payload.badges : [],
      preTest: payload.preTest ?? null,
      postTest: payload.postTest ?? null,
    }
    updateProgress(() => sanitized)
    if (parsed?.label && typeof parsed.label === 'string') {
      renameProfile(activeProfile(store).id, parsed.label)
    }
    return { ok: true }
  } catch {
    return { ok: false, error: 'Teks JSON tidak dapat dibaca. Pastikan kamu menyalin seluruh isinya.' }
  }
}
