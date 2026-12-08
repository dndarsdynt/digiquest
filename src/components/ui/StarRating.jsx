import { Star } from 'lucide-react'
import { motion } from 'framer-motion'

/** Bintang hasil misi (0–3). Bintang terisi muncul bergantian bila `animate`. */
export default function StarRating({ value = 0, max = 3, size = 32, animate }) {
  return (
    <div role="img" aria-label={`${value} dari ${max} bintang`} className="inline-flex gap-1">
      {Array.from({ length: max }, (_, i) => {
        const filled = i < value
        return (
          <motion.span
            key={i}
            initial={animate && filled ? { scale: 0, rotate: -30 } : false}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: animate ? 0.25 * i : 0, type: 'spring', stiffness: 260, damping: 14 }}
          >
            <Star size={size} strokeWidth={2} className={filled ? 'fill-sun-400 text-sun-500' : 'fill-brand-100 text-brand-200'} aria-hidden />
          </motion.span>
        )
      })}
    </div>
  )
}
