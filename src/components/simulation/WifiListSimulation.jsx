import { Wifi, WifiLow, Lock } from 'lucide-react'
import PhoneFrame from './PhoneFrame'
import { Hot } from './Hot'
import { cn } from '../../utils/cn'

/** Daftar Wi-Fi. Bagian yang bisa disentuh: n0, n1, ... */
export default function WifiListSimulation({ networks, actions = [] }) {
  return (
    <PhoneFrame bodyClassName="bg-white">
      <div className="flex items-center justify-between bg-brand-600 px-4 py-3 text-white">
        <p className="text-lg font-black">Wi-Fi</p>
        <span className="flex h-6 w-11 items-center justify-end rounded-full bg-mint-500 px-0.5" aria-label="Wi-Fi aktif"><span className="h-5 w-5 rounded-full bg-white" /></span>
      </div>
      <p className="px-4 pt-3 text-xs font-extrabold text-ink-mute">Jaringan yang tersedia</p>
      <ul className="space-y-1.5 p-3">
        {networks.map((n, i) => {
          const Icon = n.signal >= 3 ? Wifi : WifiLow
          return (
            <Hot key={n.name} id={`n${i}`} as="li" className="flex items-center gap-3 rounded-xl border-2 border-brand-100 px-3 py-2.5">
              <Icon size={22} className="shrink-0 text-ink-soft" aria-hidden />
              <div className="min-w-0 flex-1 leading-tight"><p className="truncate font-extrabold">{n.name}</p><p className="text-xs font-semibold text-ink-mute">{n.secured ? 'Terkunci dengan password' : 'Terbuka, tanpa password'}</p></div>
              {n.secured && <Lock size={16} className="text-ink-mute" aria-hidden />}
            </Hot>
          )
        })}
      </ul>
      {actions.length > 0 && (
        <div className="grid grid-cols-2 gap-2 px-3 pb-3" aria-hidden>
          {actions.map((a, i) => <span key={a} className={cn('rounded-full py-2 text-center text-sm font-extrabold', i ? 'bg-brand-100 text-brand-700' : 'bg-brand-600 text-white')}>{a}</span>)}
        </div>
      )}
    </PhoneFrame>
  )
}
