// Pembungkus LocalStorage yang aman: tidak error jika penyimpanan diblokir (mode privat, dll).
export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback
  } catch {
    return fallback
  }
}
export function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* abaikan */ }
}
