import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Award, ClipboardCheck, Download, Plus, RotateCcw, Upload, UserCheck, Trash2 } from 'lucide-react'
import { Button, Card, Modal, ProgressBar, XPChip } from '../components/ui'
import Mascot from '../components/mascot/Mascot'
import BadgeCard from '../components/progress/BadgeCard'
import CertificateModal from '../components/progress/CertificateModal'
import { WORLD_ICONS } from '../components/progress/WorldIcon'
import { worlds, allCases } from '../data/worlds'
import { badges } from '../data/badges'
import { worldStats } from '../utils/missions'
import {
  useProgress,
  useProfiles,
  resetProgress,
  switchProfile,
  createProfile,
  deleteProfile,
  exportActiveProgress,
  importActiveProgress,
} from '../hooks/useProgress'

const WORLD_BG = { brand: 'bg-brand-600', grape: 'bg-grape-500', emerald: 'bg-mint-600' }
const BAR_COLOR = { brand: 'brand', grape: 'grape', emerald: 'mint' }

export default function Progress() {
  const { xp, completed, badges: earned, preTest, postTest } = useProgress()
  const { activeId, profiles } = useProfiles()
  const activeProfile = profiles.find((p) => p.id === activeId) ?? profiles[0]

  const [confirmReset, setConfirmReset] = useState(false)
  const [certOpen, setCertOpen] = useState(false)
  const [newSlotName, setNewSlotName] = useState('')
  const [importOpen, setImportOpen] = useState(false)
  const [importText, setImportText] = useState('')
  const [importStatus, setImportStatus] = useState(null)

  const done = Object.keys(completed).length
  const stars = Object.values(completed).reduce((n, r) => n + r.stars, 0)
  const allCompleted = done >= allCases.length

  const handleCreateProfile = (e) => {
    e.preventDefault()
    createProfile(newSlotName)
    setNewSlotName('')
  }

  const handleDownloadBackup = () => {
    const json = exportActiveProgress()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `digiquest-${activeProfile.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = () => {
    const res = importActiveProgress(importText)
    if (res.ok) {
      setImportStatus({ ok: true, msg: 'Progres berhasil dimuat ke slot ini!' })
      setImportText('')
    } else {
      setImportStatus({ ok: false, msg: res.error })
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Mascot expression={done ? 'cheer' : 'happy'} size={80} />
          <div>
            <h1 className="text-3xl font-black">Progresmu</h1>
            <p className="text-ink-soft">
              {done ? `Slot aktif: ${activeProfile.label} · Lihat sejauh mana petualanganmu!` : 'Belum ada misi yang selesai. Yuk, mulai petualanganmu!'}
            </p>
          </div>
        </div>
        <Button
          variant={allCompleted ? 'primary' : 'soft'}
          icon={Award}
          disabled={!allCompleted}
          onClick={() => setCertOpen(true)}
        >
          {allCompleted ? 'Buka Sertifikat Digital' : `Sertifikat (${done}/${allCases.length} misi)`}
        </Button>
      </div>

      {/* Ringkasan Angka */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <Card className="p-3 text-center sm:p-5"><p className="text-xl font-black sm:text-3xl">{xp}</p><p className="text-xs font-bold text-ink-soft sm:text-base">Total XP</p></Card>
        <Card className="p-3 text-center sm:p-5"><p className="text-xl font-black sm:text-3xl">{done}<span className="text-sm text-ink-mute sm:text-lg">/{allCases.length}</span></p><p className="text-xs font-bold text-ink-soft sm:text-base">Misi selesai</p></Card>
        <Card className="p-3 text-center sm:p-5"><p className="text-xl font-black sm:text-3xl">{stars}</p><p className="text-xs font-bold text-ink-soft sm:text-base">Bintang</p></Card>
      </div>

      {/* Progres Tiap Dunia */}
      <section aria-labelledby="dunia" className="space-y-3">
        <h2 id="dunia" className="text-2xl font-black">Progres tiap dunia</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {worlds.map((w) => {
            const Icon = WORLD_ICONS[w.id], s = worldStats(w, completed)
            return (
              <Card key={w.id} className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white ${WORLD_BG[w.tone] ?? 'bg-brand-600'}`}><Icon size={24} aria-hidden /></span>
                  <h3 className="flex-1 text-lg font-extrabold">{w.title}</h3>
                  <XPChip xp={s.xp} />
                </div>
                <ProgressBar value={s.done} max={s.total} color={BAR_COLOR[w.tone] ?? 'brand'} label={`Progres ${w.title}`} />
                <div className="flex items-center justify-between">
                  <p className="font-bold text-ink-soft">{s.done} dari {s.total} misi</p>
                  <Button as={Link} to={`/dunia/${w.id}`} variant="soft">{s.done ? 'Lanjutkan' : 'Mulai'}</Button>
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Hasil Evaluasi Pre-Test & Post-Test */}
      <section aria-labelledby="evaluasi" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="evaluasi" className="text-2xl font-black">Evaluasi Belajar (Pre-Test & Post-Test)</h2>
          <Button as={Link} to="/evaluasi" variant="soft" icon={ClipboardCheck}>Buka Kuis Evaluasi</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-ink-soft">Pre-Test (Sebelum Bermain)</p>
              <p className="text-2xl font-black">{preTest ? `${preTest.score} / ${preTest.total}` : 'Belum dikerjakan'}</p>
            </div>
            {preTest && <span className="rounded-full bg-brand-100 px-3 py-1 text-sm font-extrabold text-brand-700">{Math.round((preTest.score / preTest.total) * 100)}%</span>}
          </Card>
          <Card className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-ink-soft">Post-Test (Setelah Bermain)</p>
              <p className="text-2xl font-black">{postTest ? `${postTest.score} / ${postTest.total}` : 'Belum dikerjakan'}</p>
            </div>
            {postTest && <span className="rounded-full bg-mint-100 px-3 py-1 text-sm font-extrabold text-mint-600">{Math.round((postTest.score / postTest.total) * 100)}%</span>}
          </Card>
        </div>
      </section>

      {/* Badge */}
      <section aria-labelledby="badge" className="space-y-3">
        <h2 id="badge" className="text-2xl font-black">Badge ({earned.length}/{badges.length})</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {badges.map((b) => <BadgeCard key={b.id} badge={b} earned={earned.includes(b.id)} />)}
        </ul>
      </section>

      {/* Slot Pemain Lokal & Cadangan Progres */}
      <section aria-labelledby="profil-lokal" className="space-y-3">
        <h2 id="profil-lokal" className="text-2xl font-black">Slot Pemain di Perangkat Ini</h2>
        <Card className="space-y-4">
          <p className="text-sm font-semibold text-ink-soft">
            Bergantian memakai komputer/tablet sekolah? Gunakan slot pemain anonim (pakai kode/julukan saja, tanpa nama lengkap).
          </p>
          <div className="flex flex-wrap gap-2">
            {profiles.map((p) => {
              const active = p.id === activeId
              return (
                <div key={p.id} className="flex items-center gap-1 rounded-full bg-cloud-100 p-1">
                  <button
                    type="button"
                    onClick={() => switchProfile(p.id)}
                    aria-pressed={active}
                    className={`flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-extrabold transition ${active ? 'bg-brand-600 text-white' : 'text-ink hover:bg-brand-100'}`}
                  >
                    <UserCheck size={16} aria-hidden />
                    {p.label} ({p.data.xp} XP)
                  </button>
                  {profiles.length > 1 && (
                    <button
                      type="button"
                      onClick={() => deleteProfile(p.id)}
                      aria-label={`Hapus slot ${p.label}`}
                      className="grid h-9 w-9 place-items-center rounded-full text-ink-mute hover:bg-coral-100 hover:text-coral-500"
                    >
                      <Trash2 size={15} aria-hidden />
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          <form onSubmit={handleCreateProfile} className="flex flex-wrap gap-2">
            <input
              type="text"
              maxLength={24}
              value={newSlotName}
              onChange={(e) => setNewSlotName(e.target.value)}
              placeholder="Label slot baru (mis. Absen 07)"
              aria-label="Label slot baru"
              className="min-h-11 flex-1 rounded-full border-2 border-brand-200 px-4 text-sm font-bold focus:border-brand-600 focus:outline-none"
            />
            <Button type="submit" variant="soft" icon={Plus}>Tambah Slot</Button>
          </form>

          <div className="flex flex-wrap gap-2 border-t border-brand-100 pt-3">
            <Button variant="soft" icon={Download} onClick={handleDownloadBackup}>Ekspor Progres (.json)</Button>
            <Button variant="soft" icon={Upload} onClick={() => { setImportStatus(null); setImportOpen(true) }}>Impor Progres</Button>
            <Button variant="ghost" icon={RotateCcw} onClick={() => setConfirmReset(true)}>Mulai dari awal</Button>
          </div>
        </Card>
      </section>

      <Modal open={confirmReset} onClose={() => setConfirmReset(false)} title="Mulai dari awal?">
        <p className="text-ink-soft">XP, bintang, dan badge pada slot <b>{activeProfile.label}</b> akan dihapus dan tidak bisa dikembalikan. Pastikan kamu sudah bicara dengan orang tua atau gurumu, ya.</p>
        <div className="mt-4 flex gap-3">
          <Button variant="soft" className="flex-1" onClick={() => setConfirmReset(false)}>Batal</Button>
          <Button variant="secondary" className="flex-1" onClick={() => { resetProgress(); setConfirmReset(false) }}>Ya, hapus</Button>
        </div>
      </Modal>

      <Modal open={importOpen} onClose={() => setImportOpen(false)} title="Impor Progres">
        <div className="space-y-3">
          <p className="text-sm text-ink-soft">Tempel isi file JSON hasil ekspor progres ke kotak di bawah ini untuk memulihkan progres pada slot aktif.</p>
          <textarea
            rows={5}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='{"app": "digiquest", ...}'
            className="w-full rounded-2xl border-2 border-brand-200 p-3 font-mono text-xs focus:border-brand-600 focus:outline-none"
          />
          {importStatus && (
            <p className={`rounded-xl px-3 py-2 text-sm font-bold ${importStatus.ok ? 'bg-mint-100 text-mint-600' : 'bg-coral-100 text-coral-500'}`}>
              {importStatus.msg}
            </p>
          )}
          <div className="flex gap-2">
            <Button variant="soft" className="flex-1" onClick={() => setImportOpen(false)}>Tutup</Button>
            <Button className="flex-1" disabled={!importText.trim()} onClick={handleImport}>Muat Progres</Button>
          </div>
        </div>
      </Modal>

      <CertificateModal
        open={certOpen}
        onClose={() => setCertOpen(false)}
        defaultLabel={activeProfile.label}
        xp={xp}
        doneCount={done}
        stars={stars}
        badgeCount={earned.length}
      />
    </div>
  )
}
