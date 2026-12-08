import { UserX } from 'lucide-react'
import PhoneFrame from './PhoneFrame'
import ChatBubble from './ChatBubble'
import { Hot } from './Hot'

/** Chat pribadi atau grup. Bagian yang bisa disentuh: banner, m0, m1, ... */
export default function ChatSimulation({ title, subtitle, unknown, banner, messages }) {
  const bannerText = banner ?? (unknown ? 'Nomor ini tidak ada di kontakmu' : null)
  return (
    <PhoneFrame title={title} subtitle={subtitle}>
      {bannerText && (
        <Hot id="banner" as="p" className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-sun-100 px-3 py-1 text-xs font-extrabold">
          <UserX size={14} aria-hidden /> {bannerText}
        </Hot>
      )}
      {messages.map((m, i) => (
        <ChatBubble key={i} partId={`m${i}`} side={m.side} sender={m.sender} time={m.time}>
          {m.text}{m.link && <> <u className="break-all text-brand-600">{m.link}</u></>}
        </ChatBubble>
      ))}
    </PhoneFrame>
  )
}
