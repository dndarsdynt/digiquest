import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Card, ProgressBar } from '../components/ui'
import Mascot from '../components/mascot/Mascot'
import { WORLD_ICONS } from '../components/progress/WorldIcon'
import { worlds } from '../data/worlds'
import { worldStats } from '../utils/missions'
import { useProgress } from '../hooks/useProgress'

export default function WorldSelect() {
  const { completed } = useProgress()
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Mascot expression="happy" size={80} />
        <div>
          <h1 className="text-3xl font-black">Pilih Dunia</h1>
          <p className="text-ink-soft">Ada {worlds.length} dunia yang bisa kamu jelajahi. Pilih salah satu, yuk!</p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {worlds.map((w) => {
          const Icon = WORLD_ICONS[w.id]
          const s = worldStats(w, completed)
          return (
            <Card key={w.id} as={Link} to={`/dunia/${w.id}`} tone={w.tone} interactive className="flex flex-col gap-4 p-6" aria-label={`${w.title}, ${s.done} dari ${s.total} misi selesai`}>
              <div className="flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20"><Icon size={30} aria-hidden /></span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white/20"><ChevronRight aria-hidden /></span>
              </div>
              <div>
                <h2 className="text-2xl font-black">{w.title}</h2>
                <p className="text-white/90">{w.description}</p>
              </div>
              <div className="space-y-2">
                <ProgressBar value={s.done} max={s.total} color="sun" label={`Progres ${w.title}`} />
                <p className="text-sm font-bold">{s.done} dari {s.total} misi selesai · {s.xp} XP</p>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
