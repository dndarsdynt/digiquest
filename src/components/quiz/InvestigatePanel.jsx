import { useEffect, useRef } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { Button, Card } from '../ui'
import Mascot from '../mascot/Mascot'
import { cn } from '../../utils/cn'

/** Panel langkah "Selidiki dulu!": anak menyentuh bagian layar, panel memberi reaksi langsung. */
export default function InvestigatePanel({ prompt, found, total, feedback, allFound, onContinue, onSkip }) {
  const box = useRef(null)
  // Di layar kecil, reaksi ada di bawah ponsel: gulirkan agar langsung terlihat.
  useEffect(() => {
    if (feedback && window.matchMedia('(max-width: 767px)').matches) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      box.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' })
    }
  }, [feedback])
  const mood = !feedback ? 'happy' : allFound ? 'cheer' : feedback.kind === 'danger' ? 'cheer' : 'thinking'
  const text = allFound ? `Hebat! Semua tanda bahaya sudah kamu temukan. ${feedback?.text ?? ''}` : feedback?.text ?? 'Sentuh bagian pada layar untuk memeriksanya.'
  return (
    <Card className="space-y-3 p-4">
      <h2 className="flex items-center gap-2 text-lg font-black sm:text-xl"><Search size={20} className="text-brand-600" aria-hidden />Selidiki dulu!</h2>
      <p className="text-sm font-bold text-ink-soft sm:text-base">{prompt}</p>
      <div className="flex items-center gap-2" role="img" aria-label={`Ditemukan ${found} dari ${total} tanda bahaya`}>
        {Array.from({ length: total }, (_, i) => <span key={i} className={cn('h-3.5 w-3.5 rounded-full border-2 transition', i < found ? 'border-coral-500 bg-coral-500' : 'border-brand-200 bg-white')} />)}
        <span className="ml-1 text-sm font-extrabold sm:text-base">{found} dari {total} ditemukan</span>
      </div>
      <div ref={box} role="status" aria-live="polite" className={cn('flex min-h-20 items-center gap-3 rounded-2xl p-3', feedback?.kind === 'danger' || allFound ? 'bg-coral-100' : 'bg-cloud-100')}>
        <Mascot expression={mood} size={50} animate={false} className="shrink-0" />
        <p className="text-sm font-bold sm:text-base">{text}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {allFound
          ? <Button size="lg" className="w-full" iconRight={ArrowRight} onClick={onContinue}>Lanjut ke Pertanyaan</Button>
          : <Button variant="ghost" onClick={onSkip}>Lewati penyelidikan</Button>}
      </div>
    </Card>
  )
}
