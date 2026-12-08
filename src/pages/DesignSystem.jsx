import { useState } from 'react'
import { ShieldCheck, Users, Trophy, ArrowRight, RotateCcw } from 'lucide-react'
import { Button, Card, ProgressBar, XPChip, StarRating, BadgeChip, Modal, Avatar } from '../components/ui'
import Mascot from '../components/mascot/Mascot'
import Logo from '../components/mascot/Logo'
import PhoneFrame from '../components/simulation/PhoneFrame'
import ChatBubble from '../components/simulation/ChatBubble'

const swatches = [
  ['Biru utama', 'bg-brand-600 text-white'], ['Biru muda', 'bg-brand-100'], ['Kuning aksi', 'bg-sun-400'],
  ['Ungu Cyberbullying', 'bg-grape-500 text-white'], ['Hijau benar', 'bg-mint-500 text-white'], ['Navy teks', 'bg-ink text-white'],
]

const Section = ({ title, children }) => (
  <section className="space-y-4">
    <h2 className="text-2xl font-black">{title}</h2>
    {children}
  </section>
)

export default function DesignSystem() {
  const [xp, setXp] = useState(40)
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState(null)

  return (
    <main className="mx-auto max-w-5xl space-y-12 px-4 py-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Logo />
        <p className="font-bold text-ink-soft">Galeri komponen — Tahap 2</p>
      </header>

      <Section title="Warna">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {swatches.map(([n, c]) => <div key={n} className={`grid h-20 place-items-center rounded-2xl p-2 text-center text-sm font-bold ${c}`}>{n}</div>)}
        </div>
      </Section>

      <Section title="Kiko, sang maskot">
        <Card className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[['happy', 'Senang'], ['cheer', 'Bersorak'], ['thinking', 'Berpikir'], ['oops', 'Semangat, coba lagi']].map(([e, l]) => (
            <div key={e} className="flex flex-col items-center text-center">
              <Mascot expression={e} size={130} />
              <p className="text-sm font-bold">{l}</p>
            </div>
          ))}
        </Card>
      </Section>

      <Section title="Tombol dan chip">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg" iconRight={ArrowRight}>Mulai Petualangan</Button>
          <Button variant="secondary">Periksa Jawaban</Button>
          <Button variant="purple" icon={Users}>Cyberbullying</Button>
          <Button variant="soft" icon={RotateCcw}>Coba Lagi</Button>
          <Button variant="ghost">Kembali</Button>
          <Button disabled>Belum terbuka</Button>
        </div>
      </Section>

      <Section title="Progres, XP, bintang, badge">
        <Card className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <XPChip xp={xp} />
            <Button variant="soft" onClick={() => setXp((x) => (x >= 100 ? 0 : x + 20))}>Tambah 20 XP</Button>
          </div>
          <ProgressBar value={xp} label="Progres Keamanan Digital" />
          <div className="flex flex-wrap items-end gap-8">
            <StarRating value={2} />
            <StarRating value={3} animate />
            <BadgeChip icon={ShieldCheck} label="Digital Explorer" />
            <BadgeChip icon={Trophy} label="Penjaga Password" locked />
          </div>
        </Card>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card tone="brand" interactive className="space-y-1"><h3 className="text-xl font-black">Keamanan Digital</h3><p>Lindungi data pribadimu.</p></Card>
          <Card tone="grape" interactive className="space-y-1"><h3 className="text-xl font-black">Cyberbullying</h3><p>Kenali, lawan, dan bantu teman.</p></Card>
        </div>
        <Button variant="soft" onClick={() => setOpen(true)}>Buka jendela contoh</Button>
        <Modal open={open} onClose={() => setOpen(false)} title="Kamu berani, itu hebat!">
          <p className="text-ink-soft">Kalau ada yang membuatmu tidak nyaman di internet, ceritakan pada orang tua atau gurumu.</p>
          <Button className="mt-4 w-full" onClick={() => setOpen(false)}>Mengerti</Button>
        </Modal>
      </Section>

      <Section title="Kerangka simulasi: ponsel dan chat">
        <div className="grid items-start gap-6 md:grid-cols-2">
          <PhoneFrame title="Hadiah Gratis" subtitle="online · 09.15">
            <ChatBubble sender="Hadiah Gratis" time="09.15">Selamat! Kamu memenangkan hadiah HP terbaru!</ChatBubble>
            <ChatBubble sender="Hadiah Gratis" time="09.15" highlight>Klik link dan masukkan nama lengkap, alamat rumah, dan password: <u className="text-brand-600">www.hadiah-gratis.com</u></ChatBubble>
            <ChatBubble side="out" time="09.16">Hah, beneran?</ChatBubble>
          </PhoneFrame>
          <Card className="space-y-3">
            <h3 className="text-lg font-black">Apa yang sebaiknya kamu lakukan?</h3>
            {['Klik link agar hadiah tidak hangus', 'Isi data yang diminta', 'Abaikan pesan dan beri tahu orang tua'].map((t, i) => (
              <button
                key={t} onClick={() => setPicked(i)} aria-pressed={picked === i}
                className={`flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 px-4 py-2 text-left font-bold transition ${picked === i ? 'border-brand-600 bg-brand-50' : 'border-brand-100 hover:border-brand-200'}`}
              >
                <Avatar name={'ABC'[i]} size={32} />{t}
              </button>
            ))}
            {picked !== null && (
              <div className="flex items-center gap-3 rounded-2xl bg-mint-100 p-3">
                <Mascot expression="cheer" size={64} animate={false} />
                <p className="font-bold">Pilihanmu tercatat. Contoh umpan balik tampil di sini.</p>
              </div>
            )}
          </Card>
        </div>
      </Section>
    </main>
  )
}
