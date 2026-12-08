import { cn } from '../../utils/cn'

const palette = ['bg-brand-500', 'bg-grape-500', 'bg-mint-500', 'bg-coral-500', 'bg-sun-500']
const hash = (s) => [...s].reduce((a, c) => a + c.charCodeAt(0), 0)

/** Avatar fiktif dari inisial — tidak memakai foto atau data orang sungguhan. */
export default function Avatar({ name, size = 40, className }) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size, fontSize: size * 0.42 }}
      className={cn('inline-grid shrink-0 place-items-center rounded-full font-extrabold text-white', palette[hash(name) % palette.length], className)}
    >
      {name.trim()[0]?.toUpperCase()}
    </span>
  )
}
