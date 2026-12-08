import { createContext, useContext } from 'react'
import { cn } from '../../utils/cn'

/**
 * Konteks "Selidiki": bagian visual yang dibungkus <Hot id> bisa disentuh anak.
 * { active, marks: {id: 'danger'|'ok'}, reveal, dangerIds, onTap }
 * Tanpa Provider (halaman lain), Hot hanya tampilan biasa.
 */
export const InvestigateCtx = createContext(null)

export function Hot({ id, as: As = 'div', className, children, ...rest }) {
  const ctx = useContext(InvestigateCtx)
  if (!ctx || !id) return <As className={className} {...rest}>{children}</As>
  const mark = ctx.marks[id]
  const revealed = ctx.reveal && ctx.dangerIds.includes(id)
  if (!ctx.active) return <As className={cn(className, revealed && 'ring-2 ring-coral-500')} {...rest}>{children}</As>
  return (
    <As
      role="button" tabIndex={0} data-hot={id} aria-pressed={!!mark}
      onClick={() => ctx.onTap(id)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), ctx.onTap(id))}
      className={cn(className, 'min-h-11 cursor-pointer transition active:scale-[0.98]',
        !mark && 'hover:ring-2 hover:ring-brand-500/60',
        mark === 'danger' && '!bg-coral-100 ring-2 ring-coral-500',
        mark === 'ok' && 'opacity-70 ring-2 ring-mint-500')}
      {...rest}
    >
      {children}
    </As>
  )
}
