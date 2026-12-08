import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const fills = { brand: 'bg-brand-600', sun: 'bg-sun-400', grape: 'bg-grape-500', mint: 'bg-mint-500' }

export default function ProgressBar({ value, max = 100, color = 'brand', label, className }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div
      role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={label}
      className={cn('h-3 w-full overflow-hidden rounded-full bg-brand-100', className)}
    >
      <motion.div className={cn('h-full rounded-full', fills[color])} initial={false} animate={{ width: `${pct}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
    </div>
  )
}
