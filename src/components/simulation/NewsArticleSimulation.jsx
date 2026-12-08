import { Globe, Forward, Calendar } from 'lucide-react'
import PhoneFrame from './PhoneFrame'
import { Hot } from './Hot'

/** Simulasi berita viral / artikel. Bagian yang bisa disentuh: source, headline, date, body, note. */
export default function NewsArticleSimulation({ site, author, date, headline, body, shareNote }) {
  return (
    <PhoneFrame bodyClassName="bg-white">
      <div className="space-y-3 p-3">
        <Hot id="source" className="flex items-center gap-2 rounded-xl border border-brand-100 bg-cloud-50 px-3 py-2 text-xs font-bold">
          <Globe size={15} className="shrink-0 text-ink-soft" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="truncate font-extrabold text-ink">{site}</p>
            {author && <p className="truncate text-ink-mute">Penulis: {author}</p>}
          </div>
        </Hot>

        <Hot id="headline" as="h3" className="rounded-xl p-1 text-lg font-black leading-snug text-ink">
          {headline}
        </Hot>

        {date && (
          <Hot id="date" as="p" className="flex w-fit items-center gap-1.5 rounded-full bg-cloud-100 px-2.5 py-1 text-xs font-bold text-ink-soft">
            <Calendar size={13} aria-hidden /> {date}
          </Hot>
        )}

        <Hot id="body" as="p" className="rounded-xl bg-cloud-50 p-3 text-sm font-semibold leading-relaxed text-ink">
          {body}
        </Hot>

        {shareNote && (
          <Hot id="note" className="flex items-center gap-2 rounded-xl bg-sun-100 px-3 py-2 text-xs font-extrabold text-ink">
            <Forward size={15} className="shrink-0" aria-hidden />
            <span>{shareNote}</span>
          </Hot>
        )}
      </div>
    </PhoneFrame>
  )
}
