import { cn } from '../../utils/cn'

const variants = {
  primary: 'bg-sun-400 text-ink hover:bg-sun-500 shadow-[0_4px_0_0_#D99A00]',
  secondary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-[0_4px_0_0_#1D47A6]',
  purple: 'bg-grape-500 text-white hover:bg-grape-600 shadow-[0_4px_0_0_#5B34B8]',
  mint: 'bg-mint-600 text-white hover:bg-mint-500 shadow-[0_4px_0_0_#0F7046]',
  soft: 'bg-brand-100 text-brand-700 hover:bg-brand-200',
  ghost: 'bg-transparent text-brand-700 hover:bg-brand-100',
}
const sizes = { md: 'min-h-12 px-5 text-base', lg: 'min-h-14 px-7 text-lg' }

/** Tombol dengan target sentuh minimal 48px. `as={Link}` untuk navigasi. */
export default function Button({ as: Comp = 'button', variant = 'primary', size = 'md', icon: Icon, iconRight: IconR, className, children, disabled, ...props }) {
  return (
    <Comp
      disabled={Comp === 'button' ? disabled : undefined}
      aria-disabled={disabled || undefined}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-extrabold transition active:translate-y-1 active:shadow-none',
        variants[variant], sizes[size],
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
      {...props}
    >
      {Icon && <Icon size={20} strokeWidth={2.5} aria-hidden />}
      {children}
      {IconR && <IconR size={20} strokeWidth={2.5} aria-hidden />}
    </Comp>
  )
}
