import { Lightbulb } from 'lucide-react'
import { motion } from 'framer-motion'
import Mascot from '../mascot/Mascot'
import { StarRating, XPChip } from '../ui'

/** Umpan balik tanpa hukuman: salah = ajakan mencoba lagi, benar = pembahasan dan hadiah. */
export default function FeedbackPanel({ correct, explanation, lesson, stars, xp }) {
  return (
    <motion.div role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 rounded-3xl ${correct ? 'bg-mint-100 p-4' : 'bg-sun-100 px-3.5 py-2.5'}`}>
      <Mascot expression={correct ? 'cheer' : 'oops'} size={correct ? 72 : 52} animate={false} className="hidden shrink-0 sm:block" />
      <div className="space-y-2">
        {correct ? (
          <>
            <p className="text-xl font-black">Hebat! Jawabanmu benar!</p>
            <p className="text-sm font-semibold sm:text-base">{explanation}</p>
            <p className="flex gap-2 rounded-2xl bg-white/75 p-3 text-sm font-bold sm:text-base"><Lightbulb className="shrink-0 text-sun-500" aria-hidden />{lesson}</p>
            <div className="flex flex-wrap items-center gap-3"><StarRating value={stars} animate /><XPChip xp={xp} plus /></div>
          </>
        ) : (
          <>
            <p className="text-base font-black sm:text-lg">Belum tepat, tidak apa-apa!</p>
            <p className="text-sm font-semibold">Baca kejadiannya sekali lagi, lalu coba pilih tindakan yang paling aman ya!</p>
          </>
        )}
      </div>
    </motion.div>
  )
}
