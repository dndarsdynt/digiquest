import { Lock } from 'lucide-react'
import { cn } from '../../utils/cn'

/** Badge pencapaian. `locked` menampilkan versi abu-abu yang belum didapat. */
export default function BadgeChip({ icon: Icon, label, locked, className }) {
  return (
    <div className={cn('flex flex-col items-center gap-2 text-center', className)}>
      <div className={cn('grid h-16 w-16 place-items-center rounded-full', locked ? 'bg-brand-100 text-ink-mute' : 'bg-sun-400 text-ink shadow-soft')}>
        {locked ? <Lock size={24} aria-hidden /> : <Icon size={30} strokeWidth={2.2} aria-hidden />}
      </div>
      <span className={cn('text-sm font-bold', locked && 'text-ink-mute')}>
        {label}{locked && <span className="sr-only"> (belum didapat)</span>}
      </span>
    </div>
  )
}
