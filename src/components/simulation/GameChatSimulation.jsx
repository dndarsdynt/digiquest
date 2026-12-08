import { Gamepad2 } from 'lucide-react'
import PhoneFrame from './PhoneFrame'
import { Hot } from './Hot'
import { cn } from '../../utils/cn'

/** Obrolan game. Bagian yang bisa disentuh: hud, l0, l1, ... */
export default function GameChatSimulation({ game, status, lines }) {
  return (
    <PhoneFrame bodyClassName="bg-ink p-3 space-y-2 text-white">
      <Hot id="hud" className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-sm font-extrabold">
        <Gamepad2 size={18} className="text-sun-400" aria-hidden /> {game}
        <span className="ml-auto text-xs font-bold text-brand-200">{status}</span>
      </Hot>
      {lines.map((l, i) => (
        <Hot key={i} id={`l${i}`} as="p" className={cn('rounded-xl px-3 py-2 text-sm font-semibold leading-snug', l.type === 'system' ? 'bg-sun-400/15 text-sun-400' : 'bg-white/10')}>
          {l.type === 'private' && <span className="mb-0.5 block text-xs font-extrabold text-grape-100">Pesan pribadi</span>}
          {l.player && <b className="text-brand-200">{l.player}{l.level && <span className="font-semibold text-white/60"> (Lv {l.level})</span>}: </b>}
          {l.text}
        </Hot>
      ))}
    </PhoneFrame>
  )
}
