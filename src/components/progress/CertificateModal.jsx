import { useState } from 'react'
import { Award, Download, Printer } from 'lucide-react'
import { Button, Modal } from '../ui'

/** Render sertifikat digital ke canvas untuk diunduh sebagai PNG offline. */
function downloadCertificatePng({ nickname, xp, doneCount, stars, badgeCount }) {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 800
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Background & border
  ctx.fillStyle = '#F7FAFF'
  ctx.fillRect(0, 0, 1200, 800)

  ctx.strokeStyle = '#2F6BEA'
  ctx.lineWidth = 18
  ctx.strokeRect(32, 32, 1136, 736)

  ctx.strokeStyle = '#FFC93C'
  ctx.lineWidth = 6
  ctx.strokeRect(54, 54, 1092, 692)

  // Header badge ribbon
  ctx.fillStyle = '#2F6BEA'
  ctx.beginPath()
  ctx.roundRect(380, 96, 440, 56, 28)
  ctx.fill()

  ctx.fillStyle = '#FFFFFF'
  ctx.font = '800 24px Nunito, system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('SERTIFIKAT KELULUSAN DIGIQUEST', 600, 132)

  ctx.fillStyle = '#4A5A8C'
  ctx.font = '700 24px Nunito, system-ui, sans-serif'
  ctx.fillText('Diberikan dengan bangga kepada:', 600, 225)

  ctx.fillStyle = '#1B2A5E'
  ctx.font = '900 54px Nunito, system-ui, sans-serif'
  ctx.fillText(nickname || 'Digital Explorer', 600, 305)

  ctx.strokeStyle = '#BBD6FF'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(300, 330)
  ctx.lineTo(900, 330)
  ctx.stroke()

  ctx.fillStyle = '#1B2A5E'
  ctx.font = '700 26px Nunito, system-ui, sans-serif'
  ctx.fillText('Telah berhasil menyelesaikan seluruh misi Keamanan Digital,', 600, 395)
  ctx.fillText('Pencegahan Cyberbullying, dan Anti-Hoaks & Etika Digital!', 600, 435)

  // Stats boxes
  const stats = [
    ['Total XP', `${xp} XP`],
    ['Misi Selesai', `${doneCount} Misi`],
    ['Bintang', `${stars} Bintang`],
    ['Badge', `${badgeCount} Badge`],
  ]
  stats.forEach(([label, val], idx) => {
    const x = 155 + idx * 230
    ctx.fillStyle = '#DCEAFF'
    ctx.beginPath()
    ctx.roundRect(x, 500, 200, 110, 20)
    ctx.fill()

    ctx.fillStyle = '#4A5A8C'
    ctx.font = '700 18px Nunito, system-ui, sans-serif'
    ctx.fillText(label, x + 100, 540)

    ctx.fillStyle = '#1B2A5E'
    ctx.font = '900 28px Nunito, system-ui, sans-serif'
    ctx.fillText(val, x + 100, 582)
  })

  ctx.fillStyle = '#4A5A8C'
  ctx.font = '700 20px Nunito, system-ui, sans-serif'
  const dateStr = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
  ctx.fillText(`DigiQuest — Be Smart, Be Safe! · ${dateStr}`, 600, 695)

  const link = document.createElement('a')
  link.download = 'sertifikat-digiquest.png'
  link.href = canvas.toDataURL('image/png')
  link.click()
}

export default function CertificateModal({ open, onClose, defaultLabel, xp, doneCount, stars, badgeCount }) {
  const [nickname, setNickname] = useState(defaultLabel || 'Digital Explorer')

  return (
    <Modal open={open} onClose={onClose} title="Sertifikat Digital Hero">
      <div className="space-y-4">
        <div className="rounded-3xl border-4 border-brand-600 bg-cloud-50 p-5 text-center">
          <span className="mx-auto mb-2 grid h-14 w-14 place-items-center rounded-full bg-sun-400 text-ink">
            <Award size={32} aria-hidden />
          </span>
          <p className="text-xs font-extrabold tracking-wide text-brand-700">SERTIFIKAT KELULUSAN</p>
          <p className="mt-1 text-2xl font-black text-ink">{nickname || 'Digital Explorer'}</p>
          <p className="mt-2 text-sm font-semibold text-ink-soft">
            Menyelesaikan {doneCount} misi · {xp} XP · {stars} Bintang · {badgeCount} Badge
          </p>
        </div>

        <div>
          <label htmlFor="cert-name" className="mb-1 block text-sm font-extrabold text-ink">
            Nama/Julukan di Sertifikat (hanya untuk dicetak, tidak disimpan):
          </label>
          <input
            id="cert-name"
            type="text"
            maxLength={32}
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="Misalnya: Digital Explorer"
            className="min-h-11 w-full rounded-2xl border-2 border-brand-200 px-3 font-bold text-ink focus:border-brand-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            className="flex-1"
            icon={Download}
            onClick={() => downloadCertificatePng({ nickname, xp, doneCount, stars, badgeCount })}
          >
            Unduh PNG
          </Button>
          <Button variant="soft" className="flex-1" icon={Printer} onClick={() => window.print()}>
            Cetak
          </Button>
        </div>
      </div>
    </Modal>
  )
}
