import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, BookOpen, Search } from 'lucide-react'
import { Button, Card } from '../components/ui'
import { glossaryTerms } from '../data/glossary'
import { cn } from '../utils/cn'

const CATEGORIES = ['Semua', 'Keamanan Digital', 'Cyberbullying', 'Anti-Hoaks & Etika']

export default function Glossary() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Semua')

  const filtered = glossaryTerms.filter((t) => {
    const matchCat = category === 'Semua' || t.category === category
    const q = query.trim().toLowerCase()
    const matchQ = !q || t.term.toLowerCase().includes(q) || t.meaning.toLowerCase().includes(q)
    return matchCat && matchQ
  })

  return (
    <div className="space-y-6">
      <Button as={Link} to="/" variant="ghost" icon={ArrowLeft} className="-ml-3">Kembali ke Beranda</Button>

      <div className="flex items-center gap-3">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700">
          <BookOpen size={30} aria-hidden />
        </span>
        <div>
          <h1 className="text-3xl font-black">Kamus Mini Digital</h1>
          <p className="text-ink-soft">Kenali arti istilah penting di internet dengan bahasa yang mudah dipahami.</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="relative">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-mute" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari istilah (mis. OTP, hoaks, privasi)..."
            aria-label="Cari istilah di kamus"
            className="min-h-12 w-full rounded-full border-2 border-brand-200 bg-white pl-11 pr-4 font-bold text-ink focus:border-brand-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={cn(
                'min-h-10 rounded-full px-4 text-sm font-extrabold transition',
                category === cat ? 'bg-brand-600 text-white' : 'bg-white text-ink-soft hover:bg-brand-100',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="py-10 text-center">
          <p className="text-lg font-extrabold">Istilah tidak ditemukan.</p>
          <p className="text-ink-soft">Coba kata kunci lain atau pilih kategori "Semua".</p>
        </Card>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <li key={item.id}>
              <Card className="flex h-full flex-col gap-2">
                <span className="w-fit rounded-full bg-brand-100 px-3 py-0.5 text-xs font-extrabold text-brand-700">
                  {item.category}
                </span>
                <h2 className="text-xl font-black text-ink">{item.term}</h2>
                <p className="font-semibold text-ink-soft">{item.meaning}</p>
                <p className="mt-auto rounded-2xl bg-sun-100 p-3 text-sm font-bold text-ink">
                  Contoh: {item.example}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
