import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, ClipboardCheck, RotateCcw, TrendingUp } from 'lucide-react'
import { Button, Card } from '../components/ui'
import Mascot from '../components/mascot/Mascot'
import { evaluationQuestions } from '../data/evaluationQuestions'
import { saveEvaluation, useProgress } from '../hooks/useProgress'
import { play } from '../utils/sound'
import { cn } from '../utils/cn'

export default function Evaluation() {
  const { preTest, postTest } = useProgress()
  const [mode, setMode] = useState(null) // 'preTest' | 'postTest' | null
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(null) // { score, total, newBadges }

  const startTest = (kind) => {
    setMode(kind)
    setAnswers({})
    setSubmitted(null)
  }

  const pick = (qId, optId) => {
    play('tap')
    setAnswers((prev) => ({ ...prev, [qId]: optId }))
  }

  const allAnswered = evaluationQuestions.every((q) => answers[q.id])

  const submitTest = () => {
    const score = evaluationQuestions.reduce(
      (sum, q) => sum + (answers[q.id] === q.correctId ? 1 : 0),
      0,
    )
    const total = evaluationQuestions.length
    const newBadges = saveEvaluation(mode, {
      score,
      total,
      dateISO: new Date().toISOString(),
    })
    play('complete')
    setSubmitted({ score, total, newBadges })
  }

  const prePct = preTest ? Math.round((preTest.score / preTest.total) * 100) : null
  const postPct = postTest ? Math.round((postTest.score / postTest.total) * 100) : null
  const diffPct = prePct !== null && postPct !== null ? postPct - prePct : null

  return (
    <div className="mx-auto max-w-3xl space-y-6 2xl:max-w-4xl">
      <Button as={Link} to="/progres" variant="ghost" icon={ArrowLeft} className="-ml-3">Kembali ke Progres</Button>

      <div className="flex items-center gap-3">
        <Mascot expression={submitted ? 'cheer' : 'happy'} size={84} />
        <div>
          <h1 className="text-3xl font-black">Evaluasi Belajar (Pre-Test & Post-Test)</h1>
          <p className="text-ink-soft">Ukur pemahamanmu sebelum dan sesudah menyelesaikan misi di DigiQuest!</p>
        </div>
      </div>

      {/* Ringkasan Perbandingan */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="text-center">
          <p className="text-sm font-bold text-ink-soft">Pre-Test</p>
          <p className="text-2xl font-black">{preTest ? `${preTest.score}/${preTest.total} (${prePct}%)` : 'Belum'}</p>
        </Card>
        <Card className="text-center">
          <p className="text-sm font-bold text-ink-soft">Post-Test</p>
          <p className="text-2xl font-black">{postTest ? `${postTest.score}/${postTest.total} (${postPct}%)` : 'Belum'}</p>
        </Card>
        <Card tone={diffPct !== null && diffPct >= 0 ? 'mint' : 'soft'} className="text-center">
          <p className="flex items-center justify-center gap-1 text-sm font-bold text-ink-soft">
            <TrendingUp size={16} aria-hidden /> Peningkatan
          </p>
          <p className="text-2xl font-black">
            {diffPct === null ? '—' : diffPct > 0 ? `+${diffPct}%` : `${diffPct}%`}
          </p>
        </Card>
      </div>

      {!mode ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="w-fit rounded-full bg-brand-100 px-3 py-1 text-xs font-extrabold text-brand-700">Langkah 1</span>
              <h2 className="text-xl font-black">Pre-Test (Sebelum Bermain)</h2>
              <p className="text-sm font-semibold text-ink-soft">
                Kerjakan {evaluationQuestions.length} soal singkat sebelum memulai misi untuk mengetahui pemahaman awalmu.
              </p>
            </div>
            <Button onClick={() => startTest('preTest')} icon={preTest ? RotateCcw : ClipboardCheck}>
              {preTest ? 'Ulangi Pre-Test' : 'Mulai Pre-Test'}
            </Button>
          </Card>

          <Card className="flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="w-fit rounded-full bg-mint-100 px-3 py-1 text-xs font-extrabold text-mint-600">Langkah 2</span>
              <h2 className="text-xl font-black">Post-Test (Setelah Bermain)</h2>
              <p className="text-sm font-semibold text-ink-soft">
                Kerjakan kembali setelah menyelesaikan misi untuk melihat seberapa banyak kemampuanmu meningkat!
              </p>
            </div>
            <Button variant="mint" onClick={() => startTest('postTest')} icon={postTest ? RotateCcw : ClipboardCheck}>
              {postTest ? 'Ulangi Post-Test' : 'Mulai Post-Test'}
            </Button>
          </Card>
        </div>
      ) : submitted ? (
        <Card tone="mint" className="space-y-4 text-center">
          <CheckCircle2 size={44} className="mx-auto text-mint-600" aria-hidden />
          <h2 className="text-2xl font-black">
            {mode === 'preTest' ? 'Pre-Test Selesai!' : 'Post-Test Selesai!'}
          </h2>
          <p className="text-xl font-black">
            Skormu: {submitted.score} dari {submitted.total} ({Math.round((submitted.score / submitted.total) * 100)}%)
          </p>
          {submitted.newBadges.length > 0 && (
            <p className="rounded-2xl bg-white p-3 font-extrabold text-ink">
              Kamu mendapatkan badge baru: Pembelajar Tangguh!
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="soft" onClick={() => setMode(null)}>Kembali ke Pilihan Tes</Button>
            <Button as={Link} to="/dunia">Lanjut Mainkan Misi</Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black">
              {mode === 'preTest' ? 'Pre-Test' : 'Post-Test'} ({Object.keys(answers).length}/{evaluationQuestions.length} dijawab)
            </h2>
            <Button variant="ghost" onClick={() => setMode(null)}>Batal</Button>
          </div>

          {evaluationQuestions.map((q, idx) => (
            <Card key={q.id} className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-brand-100 px-3 py-0.5 text-xs font-extrabold text-brand-700">{q.world}</span>
                <span className="text-xs font-bold text-ink-mute">Soal {idx + 1}</span>
              </div>
              <p className="font-extrabold text-ink">{q.question}</p>
              <div className="space-y-2">
                {q.options.map((o) => {
                  const active = answers[q.id] === o.id
                  return (
                    <button
                      key={o.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => pick(q.id, o.id)}
                      className={cn(
                        'flex min-h-12 w-full items-center gap-3 rounded-2xl border-2 px-4 py-2 text-left text-sm font-bold transition',
                        active ? 'border-brand-600 bg-brand-50' : 'border-brand-100 hover:border-brand-200',
                      )}
                    >
                      <span className={cn('grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-black uppercase', active ? 'bg-brand-600 text-white' : 'bg-cloud-100 text-ink-soft')}>
                        {o.id}
                      </span>
                      <span>{o.text}</span>
                    </button>
                  )
                })}
              </div>
            </Card>
          ))}

          <Button size="lg" className="w-full" disabled={!allAnswered} onClick={submitTest}>
            Selesai & Lihat Nilai
          </Button>
        </div>
      )}
    </div>
  )
}
