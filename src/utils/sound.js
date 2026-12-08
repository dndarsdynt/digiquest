// Efek suara dan musik latar (backsound) dibuat dengan Web Audio API (tanpa file audio, 100% offline).
// Nada "salah" sengaja lembut dan turun pelan, bukan bunyi buzzer, supaya anak tidak merasa dihukum.
import { useSyncExternalStore } from 'react'
import { loadJSON, saveJSON } from './storage'

const SOUND_KEY = 'digiquest-sound'
const BGM_KEY = 'digiquest-bgm'

let muted = loadJSON(SOUND_KEY, { muted: false }).muted
let bgmOn = loadJSON(BGM_KEY, { on: true }).on

const soundListeners = new Set()
const bgmListeners = new Set()

let ctx
let bgmGain
let bgmTimer = null
let bgmStep = 0
let nextNoteTime = 0

// Melodi ceria lembut bergaya marimba (C - G - Am - F), tempo santai ~100 BPM.
const STEP_DUR = 0.3 // detik per ketukan seperdelapan
const MELODY = [
  523.25, 659.25, 783.99, 659.25, 1046.5, 783.99, 659.25, 523.25, // C5 E5 G5 E5 C6 G5 E5 C5
  587.33, 783.99, 987.77, 783.99, 880.0, 783.99, 659.25, 587.33,  // D5 G5 B5 G5 A5 G5 E5 D5
  523.25, 659.25, 880.0, 659.25, 1046.5, 880.0, 783.99, 659.25,   // C5 E5 A5 E5 C6 A5 G5 E5
  440.0, 523.25, 698.46, 523.25, 880.0, 783.99, 659.25, 587.33,   // A4 C5 F5 C5 A5 G5 E5 D5
]
const BASS = [
  261.63, null, null, null, null, null, null, null, // C4
  196.0, null, null, null, null, null, null, null,  // G3
  220.0, null, null, null, null, null, null, null,  // A3
  174.61, null, null, null, null, null, null, null, // F3
]

const getCtx = () => {
  if (ctx) return ctx
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)
  if (AC) ctx = new AC()
  return ctx
}

function getBgmGain(c) {
  if (!bgmGain) {
    bgmGain = c.createGain()
    bgmGain.gain.value = 0.0001
    bgmGain.connect(c.destination)
  }
  return bgmGain
}

function tone(c, freq, at, dur, type = 'sine', vol = 0.14, dest = c.destination) {
  const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at
  o.type = type; o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(dest); o.start(t); o.stop(t + dur + 0.05)
}

function bgmTone(c, dest, freq, absTime, dur, type, vol) {
  const o = c.createOscillator(), g = c.createGain()
  o.type = type; o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, absTime)
  g.gain.exponentialRampToValueAtTime(vol, absTime + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, absTime + dur)
  o.connect(g).connect(dest)
  o.start(absTime)
  o.stop(absTime + dur + 0.04)
}

const seq = (c, notes, gap, dur, type, vol) => notes.forEach((f, i) => tone(c, f, i * gap, dur, type, vol))

const SOUNDS = {
  tap: (c) => tone(c, 660, 0, 0.07, 'triangle', 0.1),
  found: (c) => seq(c, [784, 1175], 0.09, 0.2, 'triangle'),
  soft: (c) => tone(c, 330, 0, 0.14, 'sine', 0.09),
  allfound: (c) => seq(c, [659, 784, 988, 1319], 0.09, 0.22, 'triangle'),
  correct: (c) => seq(c, [523, 659, 784, 1047], 0.09, 0.2, 'triangle'),
  wrong: (c) => seq(c, [349, 294], 0.14, 0.24, 'sine', 0.1),
  star: (c) => tone(c, 1319, 0, 0.22, 'triangle', 0.1),
  badge: (c) => seq(c, [523, 659, 784, 1047, 1319], 0.1, 0.26, 'triangle'),
  complete: (c) => { seq(c, [392, 523, 659, 784], 0.1, 0.24, 'triangle'); [523, 659, 784].forEach((f) => tone(c, f, 0.45, 0.6, 'sine', 0.08)) },
}

export function play(name) {
  if (muted || !SOUNDS[name]) return
  try {
    const c = getCtx(); if (!c) return
    if (c.state === 'suspended') c.resume()
    SOUNDS[name](c)
  } catch { /* suara tidak boleh membuat aplikasi error */ }
}

function scheduleBgm() {
  if (!bgmOn || (typeof document !== 'undefined' && document.hidden)) return
  try {
    const c = getCtx(); if (!c || c.state !== 'running') return
    const dest = getBgmGain(c)
    while (nextNoteTime < c.currentTime + 0.5) {
      const idx = bgmStep % MELODY.length
      const m = MELODY[idx]
      const b = BASS[idx]
      if (m) bgmTone(c, dest, m, nextNoteTime, STEP_DUR * 0.9, 'sine', 0.04)
      if (b) bgmTone(c, dest, b, nextNoteTime, STEP_DUR * 4.5, 'triangle', 0.03)
      nextNoteTime += STEP_DUR
      bgmStep += 1
    }
  } catch { /* abaikan error audio */ }
}

export function startBgm() {
  if (!bgmOn || (typeof document !== 'undefined' && document.hidden)) return
  try {
    const c = getCtx(); if (!c) return
    if (c.state === 'suspended') c.resume()
    const g = getBgmGain(c)
    g.gain.cancelScheduledValues(c.currentTime)
    g.gain.setTargetAtTime(1, c.currentTime, 0.08)
    if (!bgmTimer) {
      nextNoteTime = c.currentTime + 0.05
      scheduleBgm()
      bgmTimer = setInterval(scheduleBgm, 180)
    }
  } catch { /* abaikan error audio */ }
}

export function stopBgm() {
  if (bgmTimer) {
    clearInterval(bgmTimer)
    bgmTimer = null
  }
  try {
    if (ctx && bgmGain) {
      bgmGain.gain.cancelScheduledValues(ctx.currentTime)
      bgmGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05)
    }
  } catch { /* abaikan error audio */ }
}

export function toggleMuted() {
  muted = !muted; saveJSON(SOUND_KEY, { muted }); soundListeners.forEach((l) => l())
  if (!muted) play('tap')
}

export function toggleBgm() {
  bgmOn = !bgmOn
  saveJSON(BGM_KEY, { on: bgmOn })
  bgmListeners.forEach((l) => l())
  if (bgmOn) startBgm()
  else stopBgm()
}

export function reloadAudioPrefs() {
  muted = loadJSON(SOUND_KEY, { muted: false }).muted
  bgmOn = loadJSON(BGM_KEY, { on: true }).on
  soundListeners.forEach((l) => l())
  bgmListeners.forEach((l) => l())
}

export const useMuted = () => useSyncExternalStore((fn) => (soundListeners.add(fn), () => soundListeners.delete(fn)), () => muted)
export const useBgm = () => useSyncExternalStore((fn) => (bgmListeners.add(fn), () => bgmListeners.delete(fn)), () => bgmOn)
