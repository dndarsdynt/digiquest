import { motion, useReducedMotion } from 'framer-motion'
import { Star } from 'lucide-react'

/** Bintang berjatuhan sekali saat misi selesai. Tidak tampil bila pengguna memilih mengurangi animasi. */
export default function RewardAnimation({ count = 14 }) {
  const reduce = useReducedMotion()
  if (reduce) return null
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <motion.span key={i} className="absolute top-0" style={{ left: `${(i * 37) % 100}%` }}
          initial={{ y: -40, opacity: 0, rotate: 0 }} animate={{ y: 420, opacity: [0, 1, 1, 0], rotate: 180 }}
          transition={{ duration: 2.4 + (i % 4) * 0.4, delay: (i % 7) * 0.15, ease: 'easeIn' }}>
          <Star size={14 + (i % 3) * 6} className={i % 2 ? 'fill-sun-400 text-sun-400' : 'fill-brand-200 text-brand-200'} />
        </motion.span>
      ))}
    </div>
  )
}
