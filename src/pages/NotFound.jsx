import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import Mascot from '../components/mascot/Mascot'
import { Button } from '../components/ui'

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-md flex-col items-center gap-4 py-12 text-center">
      <Mascot expression="thinking" size={150} />
      <h1 className="text-3xl font-black">Halaman Tidak Ditemukan</h1>
      <p className="text-ink-soft">
        Wah, alamat yang kamu buka tidak ada. Yuk kembali ke beranda dan lanjutkan petualanganmu!
      </p>
      <Button as={Link} to="/" icon={Home}>Kembali ke Beranda</Button>
    </section>
  )
}
