import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Ban, Camera, HeartHandshake, MessageCircleHeart, TriangleAlert, Lightbulb, Phone } from 'lucide-react'
import { Button, Card } from '../components/ui'
import Mascot from '../components/mascot/Mascot'
import { helpTopics } from '../data/helpTopics'
import { cn } from '../utils/cn'

const ICONS = { camera: Camera, ban: Ban, talk: MessageCircleHeart, heart: HeartHandshake }

export default function Help() {
  const [activeId, setActiveId] = useState(helpTopics[0].id)
  const topic = helpTopics.find((t) => t.id === activeId)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Mascot expression="happy" size={90} />
        <div>
          <h1 className="text-3xl font-black">Aku Butuh Bantuan</h1>
          <p className="max-w-xl text-lg text-ink-soft">
            Kalau kamu mengalami cyberbullying atau merasa tidak nyaman di internet, <b>jangan sendiri</b>. Kamu tidak harus menghadapinya sendirian, dan ini bukan salahmu.
          </p>
        </div>
      </div>

      <div role="tablist" aria-label="Pilih langkah bantuan" className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4">
        {helpTopics.map((t) => {
          const Icon = ICONS[t.icon], on = t.id === activeId
          return (
            <button key={t.id} role="tab" id={`tab-${t.id}`} aria-selected={on} aria-controls="panel" onClick={() => setActiveId(t.id)}
              className={cn('flex min-h-24 flex-col items-center justify-center gap-2 rounded-3xl p-3 text-center text-sm font-extrabold shadow-soft transition sm:min-h-32 sm:p-4 sm:text-base', t.tone, on ? 'ring-4 ring-brand-600' : 'hover:-translate-y-0.5')}>
              <Icon size={30} className={t.accent} aria-hidden />
              {t.title}
              <span className="hidden text-sm font-semibold text-ink-soft md:block">{t.summary}</span>
            </button>
          )
        })}
      </div>

      <Card role="tabpanel" id="panel" aria-labelledby={`tab-${topic.id}`} className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-black">{topic.title}</h2>
        </div>
        <ol className="space-y-3">
          {topic.steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-full font-black', topic.tone, topic.accent)}>{i + 1}</span>
              <p className="pt-0.5 text-lg font-semibold">{s}</p>
            </li>
          ))}
        </ol>
        {topic.warning && (
          <p className="flex gap-3 rounded-2xl bg-coral-100 p-4 font-bold"><TriangleAlert className="shrink-0 text-coral-500" aria-hidden />{topic.warning}</p>
        )}
        {topic.tip && (
          <p className="flex gap-3 rounded-2xl bg-sun-100 p-4 font-bold"><Lightbulb className="shrink-0 text-sun-500" aria-hidden />{topic.tip}</p>
        )}
      </Card>

      <Card tone="soft" className="flex gap-3">
        <Phone className="mt-1 shrink-0 text-brand-700" aria-hidden />
        <div className="space-y-1">
          <h2 className="text-lg font-extrabold">Butuh bantuan lebih?</h2>
          <p className="font-semibold text-ink-soft">
            Minta orang tua atau gurumu menghubungi layanan pengaduan anak resmi <b>SAPA 129</b>: telepon <b>129</b> atau WhatsApp <b>08111-129-129</b>. Kalau ada bahaya yang mendesak, segera beri tahu orang dewasa di dekatmu.
          </p>
        </div>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Button as={Link} to="/" variant="soft" icon={ArrowLeft}>Kembali</Button>
          <Button as={Link} to="/kamus" variant="ghost">Buka Kamus Digital</Button>
          <Button as={Link} to="/panduan-guru" variant="ghost">Panduan Guru & Orang Tua</Button>
        </div>
        <p className="rounded-full bg-brand-600 px-5 py-2 font-extrabold text-white">Kamu berani, itu hebat!</p>
      </div>
    </div>
  )
}
