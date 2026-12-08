import { ShieldAlert } from 'lucide-react'
import PhoneFrame from './PhoneFrame'
import { Hot } from './Hot'
import { cn } from '../../utils/cn'

/** Peringatan keamanan. Bagian yang bisa disentuh: title, d0, d1, ..., note */
export default function SecurityAlertSimulation({ from, title, details = [], note, actions = [] }) {
  return (
    <PhoneFrame bodyClassName="bg-ink p-4">
      <div className="space-y-3 rounded-3xl bg-white p-4">
        <Hot id="title" className="flex items-start gap-3 rounded-xl">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-coral-100 text-coral-500"><ShieldAlert size={24} aria-hidden /></span>
          <div className="leading-tight"><p className="text-xs font-bold text-ink-mute">{from}</p><p className="text-lg font-black">{title}</p></div>
        </Hot>
        <dl className="space-y-1.5 text-sm">
          {details.map((d, i) => (
            <Hot key={d.label} id={`d${i}`} className="flex items-center justify-between gap-3 rounded-xl bg-cloud-100 px-3 py-2">
              <dt className="font-semibold text-ink-soft">{d.label}</dt><dd className="text-right font-extrabold">{d.value}</dd>
            </Hot>
          ))}
        </dl>
        {note && <Hot id="note" as="p" className="rounded-xl bg-sun-100 px-3 py-2 text-sm font-bold">{note}</Hot>}
        {actions.length > 0 && (
          <div className="grid grid-cols-2 gap-2" aria-hidden>
            {actions.map((a, i) => <span key={a} className={cn('rounded-full py-2 text-center text-sm font-extrabold', i ? 'bg-brand-100 text-brand-700' : 'bg-brand-600 text-white')}>{a}</span>)}
          </div>
        )}
      </div>
    </PhoneFrame>
  )
}
