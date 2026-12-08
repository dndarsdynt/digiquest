import { useMemo, useState } from 'react'
import { Link, useParams, Navigate, useNavigate } from 'react-router-dom'
import { ArrowLeft, RotateCcw, Search } from 'lucide-react'
import { Button, Card, Modal, XPChip } from '../components/ui'
import Mascot from '../components/mascot/Mascot'
import SimulationRenderer from '../components/simulation/SimulationRenderer'
import { InvestigateCtx } from '../components/simulation/Hot'
import ChoiceList from '../components/quiz/ChoiceList'
import FeedbackPanel from '../components/quiz/FeedbackPanel'
import InvestigatePanel from '../components/quiz/InvestigatePanel'
import InteractiveChallenge from '../components/quiz/InteractiveChallenge'
import { getCase, getWorld, DIFFICULTY } from '../data/worlds'
import { completeMission, completeBonus, useProgress } from '../hooks/useProgress'
import { calcStars, calcXp } from '../utils/xp'
import { arrangeOptions } from '../utils/shuffle'
import { missionStatus } from '../utils/missions'
import { play } from '../utils/sound'

const DETECTIVE_XP = 5   // bonus bila semua tanda bahaya ditemukan (maksimal 2 salah sentuh)
const MAX_WRONG_TAPS = 2

export default function CaseSimulation() {
  const { caseId } = useParams()
  const c = getCase(caseId)
  if (!c) return <Navigate to="/dunia" replace />
  return <CaseSimulationContent key={caseId} c={c} />
}

function CaseSimulationContent({ c }) {
  const navigate = useNavigate()
  const { completed } = useProgress()
  const inv = c.investigate
  const hasChallenge = !!c.challenge
  const [selected, setSelected] = useState(null)
  const [wrongIds, setWrongIds] = useState([])
  const [result, setResult] = useState(null) // { stars, xp, gainedXp, newBadges, bonus }
  const [resultModalOpen, setResultModalOpen] = useState(false)
  const [phase, setPhase] = useState(inv ? 'investigate' : hasChallenge ? 'challenge' : 'question')
  const [marks, setMarks] = useState({})
  const [feedback, setFeedback] = useState(null)
  const [wrongTaps, setWrongTaps] = useState(0)
  const [skipped, setSkipped] = useState(false)
  const options = useMemo(() => (c.options ? arrangeOptions(c.options, c.correctOptionId, c.id) : []), [c])
  const dangerIds = useMemo(() => (inv ? Object.keys(inv.danger) : []), [inv])

  const world = getWorld(c.category)
  // Misi yang belum terbuka tidak bisa dimainkan lewat alamat langsung.
  if (missionStatus(world.cases, world.cases.findIndex((x) => x.id === c.id), completed) === 'locked') return <Navigate to={`/dunia/${world.id}`} replace />
  const back = <Button as={Link} to={`/dunia/${world.id}`} variant="ghost" icon={ArrowLeft} className="-ml-3">Daftar misi</Button>

  if (!c.options) {
    return (
      <div className="space-y-4">{back}
        <Card className="mx-auto flex max-w-md flex-col items-center gap-2 text-center">
          <Mascot expression="thinking" size={120} />
          <h1 className="text-2xl font-black">{c.title}</h1>
          <p className="text-ink-soft">Misi ini sedang disiapkan. Coba misi lain dulu, ya!</p>
        </Card>
      </div>
    )
  }

  const found = dangerIds.filter((id) => marks[id] === 'danger').length
  const allFound = !!inv && found === dangerIds.length
  const investigating = !!inv && phase === 'investigate' && !result

  const tap = (id) => {
    if (marks[id]) { setFeedback(marks[id] === 'danger' ? { kind: 'danger', text: inv.danger[id] } : { kind: 'ok', text: inv.ok?.[id] ?? 'Bagian ini kelihatannya biasa saja.' }); return }
    if (inv.danger[id]) {
      setMarks((m) => ({ ...m, [id]: 'danger' })); setFeedback({ kind: 'danger', text: inv.danger[id] })
      play(found + 1 === dangerIds.length ? 'allfound' : 'found')
    } else {
      setMarks((m) => ({ ...m, [id]: 'ok' })); setFeedback({ kind: 'ok', text: inv.ok?.[id] ?? 'Bagian ini kelihatannya biasa saja.' })
      setWrongTaps((n) => n + 1); play('soft')
    }
  }
  const ctxValue = { active: investigating, marks, reveal: !!inv && !investigating, dangerIds, onTap: tap }

  const nextAfterInvestigate = () => setPhase(hasChallenge ? 'challenge' : 'question')

  const select = (id) => { play('tap'); setSelected(id) }
  const check = () => {
    if (selected === c.correctOptionId) {
      const attempts = wrongIds.length + 1
      const r = { stars: calcStars(attempts), xp: calcXp(c.xp, attempts) }
      const reward = completeMission(c.id, r.stars, r.xp, attempts)
      const detective = inv && allFound && !skipped && wrongTaps <= MAX_WRONG_TAPS
      const bonus = detective ? completeBonus(c.id, DETECTIVE_XP) : 0
      setResult({ ...r, ...reward, bonus })
      setResultModalOpen(true)
      play('correct')
    } else {
      setWrongIds((w) => [...w, selected]); setSelected(null); play('wrong')
    }
  }
  const lastWrong = !result && wrongIds.length > 0
  const goResult = () => navigate(`/misi/${c.id}/hasil`, {
    state: { fresh: true, gainedXp: result.gainedXp + result.bonus, newBadges: result.newBadges },
  })

  return (
    <div className="space-y-4">
      {/* Baris 1: Tombol kembali di atas, judul misi di bawahnya */}
      <div className="space-y-1.5">
        {back}
        <div className="space-y-0.5">
          <h1 className="text-2xl font-black leading-tight sm:text-3xl">{c.title}</h1>
          <p className="text-sm font-bold text-ink-soft">{DIFFICULTY[c.difficulty].label} · {c.xp} XP</p>
        </div>
      </div>

      {/* Baris 2: Kartu cerita penuh selebar kontainer */}
      <Card tone="sun" className="px-4 py-3 text-sm font-semibold leading-relaxed sm:px-5 sm:text-base">
        <p>{c.story}</p>
      </Card>

      {/* Baris 3: Simulasi HP di kiri, Panel Selidiki / Latihan / Pertanyaan di kanan */}
      <div className="grid items-start gap-6 pt-1 md:grid-cols-12 lg:gap-8">
        <div className="md:col-span-5 md:sticky md:top-20">
          <InvestigateCtx.Provider value={ctxValue}><SimulationRenderer visual={c.visual} /></InvestigateCtx.Provider>
        </div>

        <div className="md:col-span-7">
          {investigating ? (
            <InvestigatePanel
              prompt={inv.prompt ?? 'Sentuh bagian-bagian pada layar yang kelihatan mencurigakan.'}
              found={found}
              total={dangerIds.length}
              feedback={feedback}
              allFound={allFound}
              onContinue={nextAfterInvestigate}
              onSkip={() => { setSkipped(true); nextAfterInvestigate() }}
            />
          ) : phase === 'challenge' && hasChallenge && !result ? (
            <InteractiveChallenge
              challenge={c.challenge}
              onComplete={() => setPhase('question')}
              onSkip={() => setPhase('question')}
            />
          ) : (
            <Card className="space-y-3 p-4 sm:p-5">
              <h2 className="text-lg font-black leading-snug sm:text-xl">{c.question}</h2>
              <ChoiceList options={options} selectedId={selected} wrongIds={wrongIds} solvedId={result ? c.correctOptionId : null} onSelect={select} />
              {lastWrong && <FeedbackPanel correct={false} />}
              {result ? (
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button variant="soft" className="flex-1" onClick={() => setResultModalOpen(true)}>Lihat Pembahasan</Button>
                  <Button size="lg" className="flex-1" onClick={goResult}>Lihat Hasil Misi</Button>
                </div>
              ) : (
                <Button size="lg" className="w-full" disabled={!selected} onClick={check} icon={lastWrong ? RotateCcw : undefined}>
                  {lastWrong ? 'Coba Lagi' : 'Periksa Jawaban'}
                </Button>
              )}
            </Card>
          )}
        </div>
      </div>

      {/* Pop-up pembahasan & hadiah setelah jawaban benar */}
      <Modal
        open={!!result && resultModalOpen}
        onClose={() => setResultModalOpen(false)}
        title="Jawabanmu Benar!"
        size="lg"
      >
        {result && (
          <div className="space-y-3">
            <FeedbackPanel correct explanation={c.explanation} lesson={c.lesson} stars={result.stars} xp={result.xp} />
            {result.bonus > 0 && (
              <p className="flex flex-wrap items-center gap-2 rounded-2xl bg-sun-100 p-3 text-sm font-extrabold sm:text-base">
                <Search size={18} aria-hidden />
                Bonus Detektif! Kamu menemukan semua tanda bahaya.
                <XPChip xp={result.bonus} plus />
              </p>
            )}
            <Button size="lg" className="w-full" onClick={goResult}>Lihat Hasil Misi</Button>
          </div>
        )}
      </Modal>
    </div>
  )
}
