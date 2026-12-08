import { cn } from '../../utils/cn'
import { Hot } from './Hot'

/** Gelembung chat. partId menjadikannya bisa disentuh pada mode Selidiki; highlight hanya untuk demo statis. */
export default function ChatBubble({ side = 'in', sender, time, partId, highlight, children }) {
  const out = side === 'out'
  return (
    <div className={cn('flex', out ? 'justify-end' : 'justify-start')}>
      <Hot id={partId} className={cn('max-w-[85%] rounded-2xl px-3 py-2 text-sm shadow-sm', out ? 'rounded-br-md bg-mint-100' : 'rounded-bl-md bg-white', highlight && 'ring-2 ring-sun-400')}>
        {sender && <p className="text-xs font-extrabold text-grape-600">{sender}</p>}
        <div className="font-semibold">{children}</div>
        {time && <p className="mt-0.5 text-right text-xs text-ink-mute">{time}</p>}
      </Hot>
    </div>
  )
}
