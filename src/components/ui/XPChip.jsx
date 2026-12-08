import { Star } from 'lucide-react'
import { cn } from '../../utils/cn'

/** Penanda XP. `plus` menampilkan "+20 XP" untuk hadiah, tanpa plus untuk total. */
export default function XPChip({ xp, plus, className }) {
  return (
    <span className={cn('inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-sun-100 px-2.5 py-1 text-xs font-extrabold text-ink sm:gap-1.5 sm:px-3 sm:text-sm', className)}>
      <Star size={16} className="fill-sun-400 text-sun-500" aria-hidden />
      {plus ? '+' : ''}{xp} XP
    </span>
  )
}
