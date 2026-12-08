import { Link } from 'react-router-dom'
import { ArrowRight, Eye, MousePointerClick, Star, LifeBuoy, BookOpen, ClipboardCheck, GraduationCap } from 'lucide-react'
import { Button, Card } from '../components/ui'
import Mascot from '../components/mascot/Mascot'
import PhoneFrame from '../components/simulation/PhoneFrame'
import ChatBubble from '../components/simulation/ChatBubble'

const steps = [
  { icon: Eye, title: 'Lihat kejadiannya', text: 'Baca chat, postingan, atau notifikasi seperti yang ada di HP.', tone: 'bg-brand-100 text-brand-700' },
  { icon: MousePointerClick, title: 'Pilih tindakanmu', text: 'Putuskan apa yang akan kamu lakukan, lalu lihat pembahasannya.', tone: 'bg-grape-100 text-grape-600' },
  { icon: Star, title: 'Kumpulkan hadiah', text: 'Dapatkan XP, bintang, dan badge di setiap misi.', tone: 'bg-sun-100 text-sun-500' },
]

export default function Home() {
  return (
    <div className="space-y-12 md:space-y-16">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-5">
          <h1 className="text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">Jelajahi Dunia Digital dengan Aman!</h1>
          <p className="max-w-lg text-base text-ink-soft sm:text-lg">
            Jadilah Digital Explorer! Belajar menjaga diri di internet lewat permainan seru dan cerita yang mirip kejadian nyata.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button as={Link} to="/dunia" size="lg" iconRight={ArrowRight}>Mulai Petualangan</Button>
            <Button as={Link} to="/evaluasi" variant="soft" size="lg" icon={ClipboardCheck}>Pre-Test</Button>
          </div>
        </div>

        {/* Visual utama: kejadian nyata yang sedang dipikirkan Kiko */}
        <div className="relative mx-auto flex w-full max-w-md flex-col items-center pb-4 sm:pb-6 md:block md:pl-28 xl:max-w-lg">
          <PhoneFrame title="Hadiah Gratis" subtitle="online · 09.15" className="sm:rotate-2">
            <ChatBubble sender="Hadiah Gratis" time="09.15">Selamat! Kamu memenangkan hadiah HP terbaru!</ChatBubble>
            <ChatBubble sender="Hadiah Gratis" time="09.15" highlight>
              Klik link ini dan isi alamat rumahmu: <u className="text-brand-600">www.hadiah-gratis.example</u>
            </ChatBubble>
          </PhoneFrame>
          <Mascot expression="thinking" size={130} className="-mt-3 md:absolute md:-bottom-3 md:left-0 md:mt-0" />
        </div>
      </section>

      <section aria-labelledby="cara-main" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="cara-main" className="text-2xl font-black">Cara bermain</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text, tone }) => (
            <Card key={title} className="flex gap-4">
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${tone}`}><Icon size={24} aria-hidden /></span>
              <div><h3 className="text-lg font-extrabold">{title}</h3><p className="text-ink-soft">{text}</p></div>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="fitur-tambahan" className="space-y-4">
        <h2 id="fitur-tambahan" className="text-2xl font-black">Jelajahi fitur belajar lainnya</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card as={Link} to="/kamus" interactive className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700"><BookOpen size={22} aria-hidden /></span>
            <div>
              <h3 className="text-lg font-extrabold">Kamus Mini Digital</h3>
              <p className="text-sm text-ink-soft">Pelajari arti istilah seperti OTP, phishing, hoaks, dan jejak digital.</p>
            </div>
          </Card>
          <Card as={Link} to="/evaluasi" interactive className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-mint-100 text-mint-600"><ClipboardCheck size={22} aria-hidden /></span>
            <div>
              <h3 className="text-lg font-extrabold">Pre-Test & Post-Test</h3>
              <p className="text-sm text-ink-soft">Uji kemampuanmu sebelum dan sesudah menyelesaikan semua misi.</p>
            </div>
          </Card>
          <Card as={Link} to="/panduan-guru" interactive className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-grape-100 text-grape-600"><GraduationCap size={22} aria-hidden /></span>
            <div>
              <h3 className="text-lg font-extrabold">Panduan Guru & Ortu</h3>
              <p className="text-sm text-ink-soft">Ringkasan materi 30 misi dan pemantik diskusi bersama anak.</p>
            </div>
          </Card>
        </div>
      </section>

      <Card tone="mint" className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <LifeBuoy size={28} className="shrink-0 text-mint-600" aria-hidden />
          <p className="font-bold">Merasa tidak nyaman di internet? Kamu tidak sendirian. Kami punya langkah-langkah yang bisa kamu lakukan.</p>
        </div>
        <Button as={Link} to="/bantuan" variant="secondary" className="shrink-0">Aku Butuh Bantuan</Button>
      </Card>
    </div>
  )
}
