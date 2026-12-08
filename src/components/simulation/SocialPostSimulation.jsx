import { Heart, MessageCircle, MoreHorizontal, Play } from 'lucide-react'
import PhoneFrame from './PhoneFrame'
import { Avatar } from '../ui'
import { Hot } from './Hot'

function Drawing() {
  return (
    <svg viewBox="0 0 300 150" className="w-full" role="img" aria-label="Gambar rumah, pohon, dan matahari">
      <rect width="300" height="150" fill="#DCEAFF" /><rect y="115" width="300" height="35" fill="#9ADFB0" />
      <circle cx="245" cy="35" r="18" fill="#FFC93C" />
      <rect x="70" y="70" width="80" height="50" fill="#FF9E7A" /><path d="M62 72 110 38l48 34z" fill="#F0625A" />
      <rect x="100" y="92" width="20" height="28" fill="#7A5230" /><rect x="125" y="82" width="16" height="16" fill="#fff" />
      <rect x="196" y="82" width="10" height="38" fill="#7A5230" /><circle cx="201" cy="72" r="24" fill="#22B573" />
    </svg>
  )
}
function Video() {
  return (
    <div className="grid aspect-video w-full place-items-center bg-ink-soft" role="img" aria-label="Video yang sudah diedit">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-white/90 text-ink"><Play size={28} className="fill-ink" aria-hidden /></span>
    </div>
  )
}
const IMAGES = { drawing: Drawing, video: Video }

/** Postingan + komentar. Bagian yang bisa disentuh: author, note, post, image, likes, c0, c1, ... */
export default function SocialPostSimulation({ post, comments = [] }) {
  const Img = IMAGES[post.image]
  return (
    <PhoneFrame bodyClassName="bg-white">
      <div className="space-y-3 p-3">
        <Hot id="author" className="flex items-center gap-2 rounded-xl">
          <Avatar name={post.author} size={38} />
          <div className="flex-1 leading-tight"><p className="font-extrabold">{post.author}</p><p className="text-xs text-ink-mute">{post.time}</p></div>
          <MoreHorizontal size={20} className="text-ink-mute" aria-hidden />
        </Hot>
        {post.note && <Hot id="note" as="p" className="w-fit rounded-full bg-sun-100 px-2 py-0.5 text-xs font-extrabold text-ink">{post.note}</Hot>}
        <Hot id="post" as="p" className="rounded-xl font-semibold">{post.text}</Hot>
        {Img && <Hot id="image" className="overflow-hidden rounded-2xl"><Img /></Hot>}
        <Hot id="likes" className="flex items-center gap-4 rounded-xl text-sm font-bold text-ink-soft">
          <span className="flex items-center gap-1"><Heart size={18} className="fill-coral-500 text-coral-500" aria-hidden />{post.likes}</span>
          <span className="flex items-center gap-1"><MessageCircle size={18} aria-hidden />{comments.length} komentar</span>
        </Hot>
      </div>
      <ul className="space-y-2 border-t border-brand-100 bg-cloud-50 p-3">
        {comments.map((c, i) => (
          <Hot key={i} id={`c${i}`} as="li" className="flex gap-2 rounded-2xl p-2">
            <Avatar name={c.author} size={30} />
            <div className="text-sm leading-snug"><p className="font-extrabold">{c.author} <span className="font-semibold text-ink-mute">{c.time}</span></p><p className="font-semibold">{c.text}</p></div>
          </Hot>
        ))}
      </ul>
    </PhoneFrame>
  )
}
