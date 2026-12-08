import { ChevronLeft, MoreVertical } from 'lucide-react'
import { Avatar } from '../ui'

/** Bingkai ponsel untuk semua simulasi. Isi (chat, postingan, notifikasi) dikirim lewat children. */
export default function PhoneFrame({ title, subtitle, children, className = '', bodyClassName = 'space-y-2 bg-cloud-100 p-3' }) {
  return (
    <div className={`mx-auto w-full max-w-[min(100%,340px)] overflow-hidden rounded-[2rem] border-[6px] border-ink bg-white shadow-lift sm:max-w-[360px] sm:rounded-[2.25rem] sm:border-[7px] xl:max-w-[400px] ${className}`}>
      {title && (
        <div className="flex items-center gap-2 bg-brand-600 px-3 py-2.5 text-white">
          <ChevronLeft size={22} aria-hidden />
          <Avatar name={title} size={34} />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-extrabold">{title}</p>
            {subtitle && <p className="text-xs text-brand-100">{subtitle}</p>}
          </div>
          <MoreVertical size={18} aria-hidden />
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </div>
  )
}
