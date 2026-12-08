import { useState } from 'react'
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  KeyRound,
  ListOrdered,
  MessageSquareHeart,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import { Button, Card } from '../ui'
import Mascot from '../mascot/Mascot'
import { play } from '../../utils/sound'
import { cn } from '../../utils/cn'

function PasswordChallenge({ challenge, onComplete }) {
  const [value, setValue] = useState('')
  const forbidden = (challenge.forbidden ?? []).some((word) => value.toLowerCase().includes(word.toLowerCase()))
  const rules = [
    { label: 'Minimal 8 karakter', pass: value.length >= 8 },
    { label: 'Ada huruf besar (A-Z)', pass: /[A-Z]/.test(value) },
    { label: 'Ada angka (0-9)', pass: /[0-9]/.test(value) },
    { label: 'Ada simbol (!@#$ atau sejenisnya)', pass: /[^A-Za-z0-9\s]/.test(value) },
    { label: 'Tidak memakai nama/kata pribadi yang mudah ditebak', pass: value.length > 0 && !forbidden },
  ]
  const allPass = rules.every((r) => r.pass)

  return (
    <Card className="space-y-3 p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <KeyRound size={20} className="text-brand-600" aria-hidden />
        <h2 className="text-lg font-black sm:text-xl">Latihan Praktik: Buat Password Kuat</h2>
      </div>
      <p className="text-sm font-bold text-ink-soft sm:text-base">{challenge.prompt}</p>
      <div>
        <label htmlFor="pwd-practice" className="mb-1 block text-xs font-extrabold text-ink sm:text-sm">
          Coba ketik contoh password aman (tidak disimpan di mana pun):
        </label>
        <input
          id="pwd-practice"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Contoh: BintangBiru!2026"
          className="min-h-11 w-full rounded-2xl border-2 border-brand-200 bg-cloud-50 px-3.5 text-sm font-bold text-ink focus:border-brand-600 focus:outline-none sm:text-base"
        />
      </div>
      <ul className="space-y-1.5">
        {rules.map((r) => (
          <li key={r.label} className={cn('flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold sm:text-sm', r.pass ? 'bg-mint-100 text-mint-600' : 'bg-cloud-100 text-ink-soft')}>
            <Check size={15} className={cn('shrink-0', !r.pass && 'opacity-30')} aria-hidden />
            {r.label}
          </li>
        ))}
      </ul>
      {allPass && (
        <div className="flex items-center gap-3 rounded-2xl bg-mint-100 p-2.5">
          <Mascot expression="cheer" size={46} animate={false} className="shrink-0" />
          <p className="text-xs font-extrabold text-ink sm:text-sm">Mantap! Password ini kuat dan sulit ditebak orang lain.</p>
        </div>
      )}
      <Button size="lg" className="w-full" disabled={!allPass} iconRight={ArrowRight} onClick={() => { play('correct'); onComplete() }}>
        Lanjut ke Pertanyaan
      </Button>
    </Card>
  )
}

function PrivacyChallenge({ challenge, onComplete }) {
  const [settings, setSettings] = useState(() =>
    challenge.items.map((item) => item.initialSafe ?? false)
  )
  const toggle = (idx) => {
    play('tap')
    setSettings((prev) => prev.map((v, i) => (i === idx ? !v : v)))
  }
  const allSafe = settings.every((safe, idx) => safe === challenge.items[idx].safeState)

  return (
    <Card className="space-y-3 p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <SlidersHorizontal size={20} className="text-mint-600" aria-hidden />
        <h2 className="text-lg font-black sm:text-xl">Latihan Praktik: Atur Privasi Aman</h2>
      </div>
      <p className="text-sm font-bold text-ink-soft sm:text-base">{challenge.prompt}</p>
      <ul className="space-y-2">
        {challenge.items.map((item, i) => {
          const on = settings[i]
          const isSafe = on === item.safeState
          return (
            <li key={item.label} className={cn('flex items-center justify-between gap-3 rounded-2xl border-2 p-2.5 transition', isSafe ? 'border-mint-500 bg-mint-100/60' : 'border-brand-100 bg-white')}>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold sm:text-base">{item.label}</p>
                <p className="text-xs font-semibold text-ink-soft">{on ? item.onLabel : item.offLabel}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                aria-label={item.label}
                onClick={() => toggle(i)}
                className={cn('relative flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition', on ? 'justify-end bg-mint-500' : 'justify-start bg-ink-mute/40')}
              >
                <span className="h-6 w-6 rounded-full bg-white shadow" />
              </button>
            </li>
          )
        })}
      </ul>
      {allSafe && (
        <div className="flex items-center gap-3 rounded-2xl bg-mint-100 p-2.5">
          <Mascot expression="cheer" size={46} animate={false} className="shrink-0" />
          <p className="text-xs font-extrabold text-ink sm:text-sm">Semua pengaturan sudah aman! Data pribadimu kini terlindungi.</p>
        </div>
      )}
      <Button size="lg" className="w-full" disabled={!allSafe} iconRight={ArrowRight} onClick={() => { play('correct'); onComplete() }}>
        Lanjut ke Pertanyaan
      </Button>
    </Card>
  )
}

function ChecklistChallenge({ challenge, onComplete }) {
  const [picked, setPicked] = useState([])
  const toggle = (id) => {
    play('tap')
    setPicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }
  const requiredIds = challenge.items.filter((x) => x.correct).map((x) => x.id)
  const wrongPicked = picked.some((id) => !requiredIds.includes(id))
  const solved = !wrongPicked && requiredIds.every((id) => picked.includes(id))

  return (
    <Card className="space-y-3 p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <ClipboardCheck size={20} className="text-brand-600" aria-hidden />
        <h2 className="text-lg font-black sm:text-xl">Latihan Praktik: Pilih Langkah Tepat</h2>
      </div>
      <p className="text-sm font-bold text-ink-soft sm:text-base">{challenge.prompt}</p>
      <ul className="space-y-2">
        {challenge.items.map((item) => {
          const active = picked.includes(item.id)
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => toggle(item.id)}
                className={cn(
                  'flex min-h-11 w-full items-center gap-2.5 rounded-2xl border-2 px-3 py-2 text-left text-sm font-bold transition sm:text-base',
                  active
                    ? item.correct ? 'border-mint-500 bg-mint-100 text-ink' : 'border-coral-500 bg-coral-100 text-ink'
                    : 'border-brand-100 bg-white hover:border-brand-200',
                )}
              >
                <span className={cn('grid h-5 w-5 shrink-0 place-items-center rounded-md border-2', active ? 'border-brand-600 bg-brand-600 text-white' : 'border-brand-200')}>
                  {active && <Check size={13} strokeWidth={3} aria-hidden />}
                </span>
                <span>{item.text}</span>
              </button>
            </li>
          )
        })}
      </ul>
      {wrongPicked && (
        <p className="rounded-xl bg-coral-100 px-3 py-2 text-xs font-bold text-ink sm:text-sm">
          Ada langkah yang kurang tepat terpilih. Hapus centang pada langkah yang berisiko, ya!
        </p>
      )}
      {solved && (
        <div className="flex items-center gap-3 rounded-2xl bg-mint-100 p-2.5">
          <Mascot expression="cheer" size={46} animate={false} className="shrink-0" />
          <p className="text-xs font-extrabold text-ink sm:text-sm">Tepat sekali! Kamu sudah memilih semua langkah yang aman.</p>
        </div>
      )}
      <Button size="lg" className="w-full" disabled={!solved} iconRight={ArrowRight} onClick={() => { play('correct'); onComplete() }}>
        Lanjut ke Pertanyaan
      </Button>
    </Card>
  )
}

function ClassifyChallenge({ challenge, onComplete }) {
  const [answers, setAnswers] = useState({})
  const [safeLabel, dangerLabel] = challenge.labels ?? ['Aman', 'Berbahaya']
  const choose = (id, isSafe) => {
    const item = challenge.items.find((x) => x.id === id)
    setAnswers((prev) => ({ ...prev, [id]: isSafe }))
    play(item?.safe === isSafe ? 'found' : 'soft')
  }
  const solved = challenge.items.every((item) => answers[item.id] === item.safe)
  const hasWrong = challenge.items.some((item) => answers[item.id] !== undefined && answers[item.id] !== item.safe)

  return (
    <Card className="space-y-3 p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <ShieldAlert size={20} className="text-brand-600" aria-hidden />
        <h2 className="text-lg font-black sm:text-xl">{challenge.title ?? 'Latihan Praktik: Pilah Aman atau Berbahaya'}</h2>
      </div>
      <p className="text-sm font-bold text-ink-soft sm:text-base">{challenge.prompt}</p>
      <ul className="space-y-2">
        {challenge.items.map((item) => {
          const picked = answers[item.id]
          const correct = picked === item.safe
          return (
            <li key={item.id} className={cn('space-y-2 rounded-2xl border-2 p-3 transition', picked === undefined ? 'border-brand-100 bg-white' : correct ? 'border-mint-500 bg-mint-100/50' : 'border-coral-500 bg-coral-100/50')}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="min-w-0 flex-1 break-words text-sm font-extrabold text-ink">{item.text}</span>
                <div className="flex shrink-0 gap-1.5">
                  {[true, false].map((val) => {
                    const active = picked === val
                    return (
                      <button
                        key={String(val)}
                        type="button"
                        aria-pressed={active}
                        onClick={() => choose(item.id, val)}
                        className={cn(
                          'min-h-9 rounded-full px-3 text-xs font-extrabold transition',
                          active
                            ? val === item.safe
                              ? 'bg-mint-500 text-white'
                              : 'bg-coral-500 text-white'
                            : 'bg-cloud-100 text-ink-soft hover:bg-brand-100',
                        )}
                      >
                        {val ? safeLabel : dangerLabel}
                      </button>
                    )
                  })}
                </div>
              </div>
              {picked !== undefined && !correct && item.hint && (
                <p className="text-xs font-bold text-ink-soft">{item.hint}</p>
              )}
            </li>
          )
        })}
      </ul>
      {hasWrong && (
        <p className="rounded-xl bg-sun-100 px-3 py-2 text-xs font-bold text-ink sm:text-sm">
          Coba periksa lagi pilihan yang bertanda merah, ya!
        </p>
      )}
      {solved && (
        <div className="flex items-center gap-3 rounded-2xl bg-mint-100 p-2.5">
          <Mascot expression="cheer" size={46} animate={false} className="shrink-0" />
          <p className="text-xs font-extrabold text-ink sm:text-sm">Hebat! Kamu berhasil memilah semuanya dengan tepat.</p>
        </div>
      )}
      <Button size="lg" className="w-full" disabled={!solved} iconRight={ArrowRight} onClick={() => { play('correct'); onComplete() }}>
        Lanjut ke Pertanyaan
      </Button>
    </Card>
  )
}

function PermissionsChallenge({ challenge, onComplete }) {
  const [decisions, setDecisions] = useState({})
  const setDecision = (id, allow) => {
    const item = challenge.items.find((x) => x.id === id)
    setDecisions((prev) => ({ ...prev, [id]: allow }))
    play(item?.allow === allow ? 'found' : 'soft')
  }
  const solved = challenge.items.every((item) => decisions[item.id] === item.allow)

  return (
    <Card className="space-y-3 p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <ShieldCheck size={20} className="text-brand-600" aria-hidden />
        <h2 className="text-lg font-black sm:text-xl">Latihan Praktik: Saring Izin Aplikasi</h2>
      </div>
      <p className="text-sm font-bold text-ink-soft sm:text-base">{challenge.prompt}</p>
      <ul className="space-y-2">
        {challenge.items.map((item) => {
          const picked = decisions[item.id]
          const isRight = picked === item.allow
          return (
            <li key={item.id} className={cn('space-y-1.5 rounded-2xl border-2 p-3 transition', picked === undefined ? 'border-brand-100 bg-white' : isRight ? 'border-mint-500 bg-mint-100/50' : 'border-coral-500 bg-coral-100/50')}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-extrabold text-ink">{item.label}</span>
                <div className="flex gap-1.5">
                  {[['Tolak', false], ['Izinkan', true]].map(([lbl, val]) => {
                    const active = picked === val
                    return (
                      <button
                        key={lbl}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDecision(item.id, val)}
                        className={cn(
                          'min-h-9 rounded-full px-3 text-xs font-extrabold transition',
                          active
                            ? val === item.allow
                              ? 'bg-mint-500 text-white'
                              : 'bg-coral-500 text-white'
                            : 'bg-cloud-100 text-ink-soft hover:bg-brand-100',
                        )}
                      >
                        {lbl}
                      </button>
                    )
                  })}
                </div>
              </div>
              {picked !== undefined && <p className="text-xs font-bold text-ink-soft">{item.reason}</p>}
            </li>
          )
        })}
      </ul>
      {solved && (
        <div className="flex items-center gap-3 rounded-2xl bg-mint-100 p-2.5">
          <Mascot expression="cheer" size={46} animate={false} className="shrink-0" />
          <p className="text-xs font-extrabold text-ink sm:text-sm">Bagus! Kamu tahu izin mana yang perlu ditolak demi keamanan.</p>
        </div>
      )}
      <Button size="lg" className="w-full" disabled={!solved} iconRight={ArrowRight} onClick={() => { play('correct'); onComplete() }}>
        Lanjut ke Pertanyaan
      </Button>
    </Card>
  )
}

function ReplyChallenge({ challenge, onComplete }) {
  const [pickedId, setPickedId] = useState(null)
  const picked = challenge.choices.find((c) => c.id === pickedId)
  const solved = !!picked?.safe

  const choose = (choice) => {
    setPickedId(choice.id)
    play(choice.safe ? 'found' : 'soft')
  }

  return (
    <Card className="space-y-3 p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <MessageSquareHeart size={20} className="text-grape-600" aria-hidden />
        <h2 className="text-lg font-black sm:text-xl">Latihan Praktik: Pilih Balasan yang Bijak</h2>
      </div>
      <p className="text-sm font-bold text-ink-soft sm:text-base">{challenge.prompt}</p>

      <div className="space-y-2 rounded-2xl bg-cloud-100 p-3 text-sm">
        <div className="w-fit max-w-[88%] rounded-2xl rounded-bl-sm bg-white px-3 py-2 font-semibold shadow-sm">
          <p className="text-xs font-extrabold text-grape-600">{challenge.sender}</p>
          <p>{challenge.incoming}</p>
        </div>
        <div className="flex justify-end">
          <div className={cn('w-fit max-w-[88%] rounded-2xl rounded-br-sm px-3 py-2 font-bold shadow-sm', picked ? (picked.safe ? 'bg-mint-100 text-ink' : 'bg-coral-100 text-ink') : 'border-2 border-dashed border-brand-200 bg-white/70 text-ink-mute')}>
            {picked ? picked.text : 'Pilih kalimat balasanmu di bawah...'}
          </div>
        </div>
      </div>

      <ul className="space-y-2">
        {challenge.choices.map((c) => {
          const active = c.id === pickedId
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => choose(c)}
                className={cn(
                  'w-full rounded-2xl border-2 px-3 py-2 text-left text-xs font-bold transition sm:text-sm',
                  active
                    ? c.safe ? 'border-mint-500 bg-mint-100' : 'border-coral-500 bg-coral-100'
                    : 'border-brand-100 bg-white hover:border-brand-200',
                )}
              >
                {c.text}
              </button>
            </li>
          )
        })}
      </ul>

      {picked && (
        <p className={cn('rounded-xl px-3 py-2 text-xs font-bold sm:text-sm', picked.safe ? 'bg-mint-100 text-ink' : 'bg-sun-100 text-ink')}>
          {picked.feedback}
        </p>
      )}
      <Button size="lg" className="w-full" disabled={!solved} iconRight={ArrowRight} onClick={() => { play('correct'); onComplete() }}>
        Lanjut ke Pertanyaan
      </Button>
    </Card>
  )
}

function OrderChallenge({ challenge, onComplete }) {
  const [sequence, setSequence] = useState([])
  const toggleStep = (step) => {
    if (sequence.includes(step.id)) {
      play('tap')
      setSequence((prev) => prev.filter((id) => id !== step.id))
      return
    }
    const next = [...sequence, step.id]
    setSequence(next)
    const expectedOrder = next.length
    play(step.order === expectedOrder ? 'found' : 'soft')
  }

  const allPicked = sequence.length === challenge.steps.length
  const solved = allPicked && sequence.every((id, idx) => challenge.steps.find((s) => s.id === id)?.order === idx + 1)

  return (
    <Card className="space-y-3 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ListOrdered size={20} className="text-brand-600" aria-hidden />
          <h2 className="text-lg font-black sm:text-xl">Latihan Praktik: Urutkan Langkahnya</h2>
        </div>
        {sequence.length > 0 && (
          <button type="button" onClick={() => setSequence([])} className="inline-flex items-center gap-1 text-xs font-extrabold text-brand-700 hover:underline">
            <RotateCcw size={13} aria-hidden /> Ulangi
          </button>
        )}
      </div>
      <p className="text-sm font-bold text-ink-soft sm:text-base">{challenge.prompt}</p>

      <ul className="space-y-2">
        {challenge.steps.map((step) => {
          const pos = sequence.indexOf(step.id)
          const picked = pos !== -1
          const rightSpot = picked && step.order === pos + 1
          return (
            <li key={step.id}>
              <button
                type="button"
                aria-pressed={picked}
                onClick={() => toggleStep(step)}
                className={cn(
                  'flex min-h-11 w-full items-center gap-3 rounded-2xl border-2 px-3 py-2 text-left text-sm font-bold transition',
                  picked
                    ? rightSpot ? 'border-mint-500 bg-mint-100' : 'border-coral-500 bg-coral-100'
                    : 'border-brand-100 bg-white hover:border-brand-200',
                )}
              >
                <span className={cn('grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-black', picked ? (rightSpot ? 'bg-mint-500 text-white' : 'bg-coral-500 text-white') : 'bg-cloud-100 text-ink-mute')}>
                  {picked ? pos + 1 : '?'}
                </span>
                <span>{step.text}</span>
              </button>
            </li>
          )
        })}
      </ul>

      {allPicked && !solved && (
        <p className="rounded-xl bg-sun-100 px-3 py-2 text-xs font-bold text-ink sm:text-sm">
          Urutannya masih tertukar! Klik langkah yang merah atau tekan "Ulangi" untuk menyusun dari langkah 1.
        </p>
      )}
      {solved && (
        <div className="flex items-center gap-3 rounded-2xl bg-mint-100 p-2.5">
          <Mascot expression="cheer" size={46} animate={false} className="shrink-0" />
          <p className="text-xs font-extrabold text-ink sm:text-sm">Urutan langkahmu sudah tepat sekali!</p>
        </div>
      )}
      <Button size="lg" className="w-full" disabled={!solved} iconRight={ArrowRight} onClick={() => { play('correct'); onComplete() }}>
        Lanjut ke Pertanyaan
      </Button>
    </Card>
  )
}

/** Latihan interaktif tambahan sebelum menjawab pertanyaan kuis. */
export default function InteractiveChallenge({ challenge, onComplete, onSkip }) {
  return (
    <div className="space-y-2.5">
      {challenge.type === 'password' && <PasswordChallenge challenge={challenge} onComplete={onComplete} />}
      {challenge.type === 'privacy' && <PrivacyChallenge challenge={challenge} onComplete={onComplete} />}
      {challenge.type === 'checklist' && <ChecklistChallenge challenge={challenge} onComplete={onComplete} />}
      {challenge.type === 'classify' && <ClassifyChallenge challenge={challenge} onComplete={onComplete} />}
      {challenge.type === 'permissions' && <PermissionsChallenge challenge={challenge} onComplete={onComplete} />}
      {challenge.type === 'reply' && <ReplyChallenge challenge={challenge} onComplete={onComplete} />}
      {challenge.type === 'order' && <OrderChallenge challenge={challenge} onComplete={onComplete} />}
      <Button variant="ghost" onClick={onSkip}>Lewati latihan praktik</Button>
    </div>
  )
}
