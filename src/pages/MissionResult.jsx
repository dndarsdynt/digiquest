import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { ArrowRight, BookOpen, Lightbulb, Trophy } from 'lucide-react'
import { Button, Card, BadgeChip, StarRating, XPChip } from '../components/ui'
import Mascot from '../components/mascot/Mascot'
import RewardAnimation from '../components/quiz/RewardAnimation'
import { BADGE_ICONS } from '../components/progress/badgeIcons'
import { getCase, getWorld } from '../data/worlds'
import { getBadge } from '../data/badges'
import { worldStats } from '../utils/missions'
import { play } from '../utils/sound'
import { useProgress } from '../hooks/useProgress'

export default function MissionResult() {
  const { caseId } = useParams()
  const { state } = useLocation()
  const { completed } = useProgress()
  const [showSummary, setShowSummary] = useState(false)
  const fresh = !!state?.fresh
  const starCount = completed[caseId]?.stars ?? 0
  const gotBadges = (state?.newBadges ?? []).length > 0
  // Suara perayaan hanya saat misi baru saja selesai, bukan saat membuka pembahasan lagi.
  useEffect(() => {
    if (!fresh) return
    const timers = [setTimeout(() => play('complete'), 150)]
    for (let i = 0; i < starCount; i++) timers.push(setTimeout(() => play('star'), 900 + i * 250))
    if (gotBadges) timers.push(setTimeout(() => play('badge'), 900 + starCount * 250 + 200))
    return () => timers.forEach(clearTimeout)
  }, [fresh, starCount, gotBadges])
  const c = getCase(caseId)
  const result = completed[caseId]
  if (!c) return <Navigate to="/dunia" replace />
  if (!result) return <Navigate to={`/misi/${caseId}`} replace />

  const world = getWorld(c.category)
  const index = world.cases.findIndex((x) => x.id === c.id)
  const next = world.cases[index + 1]
  const stats = worldStats(world, completed)
  const newBadges = (state?.newBadges ?? []).map(getBadge).filter(Boolean)
  const correct = c.options.find((o) => o.id === c.correctOptionId)

  return (
    <div className="mx-auto max-w-3xl space-y-5 2xl:max-w-4xl">
      <section className="relative overflow-hidden rounded-4xl bg-ink p-6 text-center text-white shadow-lift md:p-10">
        {fresh && <RewardAnimation />}
        <div className="relative flex flex-col items-center gap-3">
          <Mascot expression="cheer" size={130} />
          <h1 className="text-4xl font-black">Misi Selesai!</h1>
          <p className="max-w-md text-brand-100">
            Kamu hebat! Kamu sudah menyelesaikan Misi {index + 1}: <b className="text-white">{c.title}</b> di dunia {world.title}.
          </p>

          <div className="mt-2 grid w-full max-w-lg gap-3 sm:grid-cols-3">
            <div className="flex flex-col items-center gap-1 rounded-2xl bg-white/10 p-3">
              <StarRating value={result.stars} size={26} animate={fresh} />
              <span className="text-sm font-bold">Bintang</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-white/10 p-3">
              {state?.gainedXp > 0 ? <XPChip xp={state.gainedXp} plus /> : <XPChip xp={result.xp} />}
              <span className="text-sm font-bold">{state?.gainedXp > 0 ? 'XP baru' : 'XP misi ini'}</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-white/10 p-3">
              <span className="text-xl font-black">{stats.done}/{stats.total}</span>
              <span className="text-sm font-bold">Misi selesai</span>
            </div>
          </div>

          {newBadges.length > 0 && (
            <div className="mt-2 w-full max-w-lg rounded-2xl bg-white/10 p-4">
              <p className="mb-3 flex items-center justify-center gap-2 font-extrabold"><Trophy size={20} className="text-sun-400" aria-hidden /> Badge baru untukmu!</p>
              <div className="flex flex-wrap justify-center gap-6">
                {newBadges.map((b) => <BadgeChip key={b.id} icon={BADGE_ICONS[b.icon]} label={b.title} />)}
              </div>
            </div>
          )}

          <div className="mt-3 flex w-full max-w-sm flex-col gap-3">
            {next ? (
              <Button as={Link} to={`/misi/${next.id}`} size="lg" iconRight={ArrowRight}>Lanjut ke Misi Berikutnya</Button>
            ) : (
              <Button as={Link} to="/progres" size="lg" iconRight={ArrowRight}>Lihat Progresmu</Button>
            )}
            <Button variant="soft" icon={BookOpen} onClick={() => setShowSummary((v) => !v)} aria-expanded={showSummary}>
              {showSummary ? 'Tutup Ringkasan' : 'Lihat Ringkasan Pembelajaran'}
            </Button>
            <Button as={Link} to={`/dunia/${world.id}`} variant="ghost" className="text-white hover:bg-white/10">Kembali ke Daftar Misi</Button>
          </div>
        </div>
      </section>

      <Card tone="sun" className="flex gap-3 font-bold">
        <Lightbulb className="shrink-0 text-sun-500" aria-hidden />
        <div className="space-y-2"><p className="text-lg">{c.lesson}</p></div>
      </Card>

      {showSummary && (
        <Card className="space-y-3">
          <h2 className="text-xl font-black">Ringkasan: {c.title}</h2>
          <p className="text-ink-soft">{c.story}</p>
          <p className="font-extrabold">{c.question}</p>
          <p className="rounded-2xl bg-mint-100 p-3 font-bold">Tindakan paling tepat: {correct.text}</p>
          <p className="font-semibold">{c.explanation}</p>
        </Card>
      )}
    </div>
  )
}
