import { cn } from '../../utils/cn'

const tones = {
  white: 'bg-white',
  brand: 'bg-brand-600 text-white',
  grape: 'bg-grape-500 text-white',
  emerald: 'bg-mint-600 text-white',
  sun: 'bg-sun-100',
  mint: 'bg-mint-100',
  soft: 'bg-brand-50',
}

export default function Card({ as: Comp = 'div', tone = 'white', interactive, className, children, ...props }) {
  return (
    <Comp
      className={cn('rounded-3xl p-5 shadow-soft', tones[tone], interactive && 'transition hover:-translate-y-1 hover:shadow-lift', className)}
      {...props}
    >
      {children}
    </Comp>
  )
}
