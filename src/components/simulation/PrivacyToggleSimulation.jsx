import { Lock, Globe } from 'lucide-react'
import PhoneFrame from './PhoneFrame'
import { Hot } from './Hot'
import { cn } from '../../utils/cn'

/** Simulasi pengaturan privasi akun. Bagian yang bisa disentuh: p0, p1, ..., note. */
export default function PrivacyToggleSimulation({ appName, username, items = [], note }) {
  return (
    <PhoneFrame bodyClassName="bg-white">
      <div className="flex items-center justify-between bg-mint-600 px-4 py-3 text-white">
        <div>
          <p className="text-xs font-bold text-white/80">{appName}</p>
          <p className="text-base font-black">Pengaturan Privasi · {username}</p>
        </div>
        <Lock size={20} aria-hidden />
      </div>
      <ul className="space-y-2 p-3">
        {items.map((item, i) => (
          <Hot key={item.label} id={`p${i}`} as="li" className="flex items-center justify-between gap-3 rounded-2xl border-2 border-brand-100 px-3 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="font-extrabold leading-tight">{item.label}</p>
              <p className="text-xs font-semibold text-ink-soft">{item.detail}</p>
            </div>
            <span className={cn('shrink-0 rounded-full px-2.5 py-1 text-xs font-extrabold', item.risky ? 'bg-coral-100 text-coral-500' : 'bg-mint-100 text-mint-600')}>
              {item.status}
            </span>
          </Hot>
        ))}
      </ul>
      {note && (
        <div className="px-3 pb-3">
          <Hot id="note" as="p" className="flex items-center gap-2 rounded-xl bg-sun-100 px-3 py-2 text-xs font-bold text-ink">
            <Globe size={15} className="shrink-0" aria-hidden />
            <span>{note}</span>
          </Hot>
        </div>
      )}
    </PhoneFrame>
  )
}
