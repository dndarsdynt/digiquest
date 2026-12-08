import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowLeft, Check, Lock, Play, Eye, RotateCcw } from 'lucide-react'
import { Button, Card, ProgressBar, XPChip, StarRating } from '../components/ui'
import { WORLD_ICONS } from '../components/progress/WorldIcon'
import { getWorld, DIFFICULTY } from '../data/worlds'
import { missionStatus, worldStats } from '../utils/missions'
import { useProgress } from '../hooks/useProgress'
import { cn } from '../utils/cn'

function MissionCard({ mission, number, status, result, prevTitle, button }) {
  const done = status === 'done', locked = status === 'locked'
  return (
    <li>
      <Card
        className={cn('flex items-center gap-4', locked && 'bg-white/60 shadow-none', status === 'open' && 'ring-4 ring-sun-400')}
        aria-label={`Misi ${number}: ${mission.title}. ${done ? 'Selesai' : locked ? 'Terkunci' : 'Terbuka'}`}
      >
        <span className={cn('grid h-12 w-12 shrink-0 place-items-center rounded-full text-lg font-black',
          done && 'bg-mint-500 text-white', status === 'open' && 'bg-sun-400 text-ink', locked && 'bg-brand-100 text-ink-mute')}>
          {done ? <Check size={26} strokeWidth={3} aria-hidden /> : locked ? <Lock size={22} aria-hidden /> : number}
        </span>

        <div className="min-w-0 flex-1">
          <h3 className={cn('text-lg font-extrabold leading-snug', locked && 'text-ink-mute')}>{mission.title}</h3>
          {locked ? (
            <p className="text-sm text-ink-mute">Selesaikan “{prevTitle}” dulu</p>
          ) : done ? (
            <StarRating value={result.stars} size={20} />
          ) : (
            <XPChip xp={mission.xp} plus />
          )}
        </div>

        {done && (
          <div className="flex shrink-0 flex-wrap justify-end gap-2">
            <Button as={Link} to={`/misi/${mission.id}`} variant="ghost" icon={RotateCcw} aria-label={`Mainkan lagi ${mission.title}`}>
              <span className="hidden sm:inline">Mainkan Lagi</span>
            </Button>
            <Button as={Link} to={`/misi/${mission.id}/hasil`} variant="soft" icon={Eye} aria-label={`Lihat pembahasan ${mission.title}`}>
              <span className="hidden sm:inline">Pembahasan</span>
            </Button>
          </div>
        )}
        {status === 'open' && <Button as={Link} to={`/misi/${mission.id}`} variant={button} icon={Play} aria-label={`Mulai misi ${mission.title}`}>Mulai</Button>}
      </Card>
    </li>
  )
}

export default function MissionList() {
  const { worldId } = useParams()
  const { completed } = useProgress()
  const world = getWorld(worldId)
  if (!world) return <Navigate to="/dunia" replace />

  const Icon = WORLD_ICONS[world.id]
  const s = worldStats(world, completed)
  const groups = [1, 2, 3].map((d) => ({
    d, items: world.cases.map((c, i) => ({ c, i })).filter(({ c }) => c.difficulty === d),
  }))

  return (
    <div className="space-y-6">
      <Button as={Link} to="/dunia" variant="ghost" icon={ArrowLeft} className="-ml-3">Pilih dunia lain</Button>

      <Card tone={world.tone} className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/20"><Icon size={34} aria-hidden /></span>
        <div className="flex-1 space-y-2">
          <h1 className="text-3xl font-black">{world.title}</h1>
          <p className="text-white/90">{world.description}</p>
          <ProgressBar value={s.done} max={s.total} color="sun" label={`Progres ${world.title}`} />
          <p className="text-sm font-bold">{s.done} dari {s.total} misi selesai · {s.xp} XP</p>
        </div>
      </Card>

      {groups.map(({ d, items }) => (
        <section key={d} aria-labelledby={`lv-${d}`} className="space-y-3">
          <div>
            <h2 id={`lv-${d}`} className="text-xl font-black">{DIFFICULTY[d].label}</h2>
            <p className="text-sm text-ink-soft">{DIFFICULTY[d].hint}</p>
          </div>
          <ul className="grid gap-3 md:grid-cols-2">
            {items.map(({ c, i }) => (
              <MissionCard key={c.id} mission={c} number={i + 1} status={missionStatus(world.cases, i, completed)}
                result={completed[c.id]} prevTitle={world.cases[i - 1]?.title} button={world.button} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
