import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, GraduationCap, Printer, MessageSquareHeart } from 'lucide-react'
import { Button, Card } from '../components/ui'
import { worlds, DIFFICULTY } from '../data/worlds'
import { cn } from '../utils/cn'

const DISCUSSION_TIPS = [
  'Ajak siswa menjelaskan alasan sebelum memilih jawaban: "Bagian mana di layar yang membuatmu curiga?"',
  'Tekankan bahwa salah mencoba tidak berarti gagal — ajak berdiskusi tentang pesan pembelajaran di akhir misi.',
  'Untuk kasus Cyberbullying dan ancaman foto, selalu ingatkan bahwa korban tidak bersalah dan boleh langsung bercerita kepada orang dewasa.',
  'Gunakan Mode Slot Pemain di halaman Progres bila satu komputer/tablet dipakai bergantian di lab sekolah.',
]

export default function TeacherGuide() {
  const [worldFilter, setWorldFilter] = useState('all')
  const visibleWorlds = worldFilter === 'all' ? worlds : worlds.filter((w) => w.id === worldFilter)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button as={Link} to="/" variant="ghost" icon={ArrowLeft} className="-ml-3">Kembali ke Beranda</Button>
        <Button variant="soft" icon={Printer} onClick={() => window.print()}>Cetak Panduan</Button>
      </div>

      <div className="flex items-center gap-3">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-grape-100 text-grape-600">
          <GraduationCap size={30} aria-hidden />
        </span>
        <div>
          <h1 className="text-3xl font-black">Panduan Guru & Orang Tua</h1>
          <p className="text-ink-soft">Ringkasan kurikulum {worlds.reduce((n, w) => n + w.cases.length, 0)} misi dan pemantik diskusi untuk siswa kelas 6 SD.</p>
        </div>
      </div>

      <Card tone="sun" className="space-y-3">
        <h2 className="flex items-center gap-2 text-xl font-black">
          <MessageSquareHeart size={22} aria-hidden /> Tips Mendampingi Anak Bermain
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 font-semibold text-ink">
          {DISCUSSION_TIPS.map((tip) => <li key={tip}>{tip}</li>)}
        </ul>
      </Card>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter dunia">
        <button
          type="button"
          onClick={() => setWorldFilter('all')}
          className={cn('min-h-10 rounded-full px-4 text-sm font-extrabold transition', worldFilter === 'all' ? 'bg-brand-600 text-white' : 'bg-white text-ink-soft hover:bg-brand-100')}
        >
          Semua Dunia
        </button>
        {worlds.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setWorldFilter(w.id)}
            className={cn('min-h-10 rounded-full px-4 text-sm font-extrabold transition', worldFilter === w.id ? 'bg-brand-600 text-white' : 'bg-white text-ink-soft hover:bg-brand-100')}
          >
            {w.title}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {visibleWorlds.map((w) => (
          <section key={w.id} className="space-y-3">
            <div>
              <h2 className="text-2xl font-black">{w.title}</h2>
              <p className="text-ink-soft">{w.description}</p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {w.cases.map((c, idx) => (
                <Card key={c.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-brand-700">Misi {idx + 1} · {DIFFICULTY[c.difficulty].label}</span>
                    <span className="text-ink-mute">{c.xp} XP</span>
                  </div>
                  <h3 className="text-lg font-black">{c.title}</h3>
                  <p className="text-sm font-semibold text-ink-soft">{c.lesson}</p>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
