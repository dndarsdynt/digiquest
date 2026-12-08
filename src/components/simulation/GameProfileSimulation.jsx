import { Globe } from 'lucide-react'
import PhoneFrame from './PhoneFrame'
import { Hot } from './Hot'
import { cn } from '../../utils/cn'

function UniformAvatar() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 rounded-full border-4 border-white bg-brand-100" role="img" aria-label="Avatar anak berseragam sekolah">
      <path d="M8 64c2-14 12-20 24-20s22 6 24 20z" fill="#fff" /><path d="M28 44l4 8 4-8z" fill="#F0625A" />
      <circle cx="32" cy="28" r="12" fill="#FFD3AE" /><path d="M20 26c0-10 8-14 14-13 7 1 10 8 10 13-4-5-8-6-12-6s-9 1-12 6z" fill="#2B2A4A" />
    </svg>
  )
}

/** Pengaturan profil game. Bagian yang bisa disentuh: f0, f1, ..., visibility */
export default function GameProfileSimulation({ game, username, level, fields, visibility, actions = [] }) {
  return (
    <PhoneFrame bodyClassName="bg-white">
      <div className="flex items-center gap-3 bg-brand-600 p-4 text-white">
        <UniformAvatar />
        <div className="leading-tight"><p className="text-xs font-bold text-brand-100">{game}</p><p className="text-xl font-black">{username}</p><p className="text-sm font-bold">Level {level}</p></div>
      </div>
      <dl className="space-y-2 p-3">
        {fields.map((f, i) => (
          <Hot key={f.label} id={`f${i}`} className="rounded-xl border-2 border-brand-100 px-3 py-2">
            <dt className="text-xs font-bold text-ink-mute">{f.label}</dt><dd className="font-extrabold">{f.value}</dd>
          </Hot>
        ))}
        {visibility && <Hot id="visibility" as="p" className="flex items-center gap-2 rounded-xl bg-sun-100 px-3 py-2 text-sm font-bold"><Globe size={16} aria-hidden />{visibility}</Hot>}
        {actions.length > 0 && (
          <div className="grid grid-cols-2 gap-2 pt-1" aria-hidden>
            {actions.map((a, i) => <span key={a} className={cn('rounded-full py-2 text-center text-sm font-extrabold', i ? 'bg-brand-100 text-brand-700' : 'bg-brand-600 text-white')}>{a}</span>)}
          </div>
        )}
      </dl>
    </PhoneFrame>
  )
}
