import { Check, X } from 'lucide-react'
import { cn } from '../../utils/cn'

/** Pilihan jawaban. wrongIds: pilihan yang sudah dicoba; solvedId: jawaban benar setelah berhasil. */
export default function ChoiceList({ options, selectedId, wrongIds = [], solvedId, onSelect }) {
  return (
    <ul className="space-y-2" role="radiogroup" aria-label="Pilihan tindakan">
      {options.map((o, i) => {
        const wrong = wrongIds.includes(o.id), right = solvedId === o.id, selected = selectedId === o.id
        return (
          <li key={o.id}>
            <button
              type="button" role="radio" aria-checked={selected || right} disabled={wrong || !!solvedId} onClick={() => onSelect(o.id)}
              className={cn('flex min-h-12 w-full items-center gap-2.5 rounded-2xl border-2 px-3 py-2 text-left text-sm font-bold transition sm:text-base xl:min-h-14',
                'border-brand-100 bg-white enabled:hover:border-brand-200',
                selected && 'border-brand-600 bg-brand-50', wrong && 'border-coral-100 bg-coral-100/60 text-ink-soft', right && 'border-mint-500 bg-mint-100')}
            >
              <span className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-100 text-sm font-black text-brand-700',
                selected && 'bg-brand-600 text-white', wrong && 'bg-coral-500 text-white', right && 'bg-mint-500 text-white')}>
                {right ? <Check size={18} strokeWidth={3} aria-hidden /> : wrong ? <X size={18} strokeWidth={3} aria-hidden /> : 'ABCD'[i]}
              </span>
              <span>{o.text}{wrong && <span className="sr-only"> (belum tepat)</span>}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
