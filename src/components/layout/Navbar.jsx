import { NavLink, Link } from 'react-router-dom'
import { Home, Compass, Trophy, LifeBuoy, BookOpen } from 'lucide-react'
import Logo from '../mascot/Logo'
import { XPChip } from '../ui'
import SoundToggle from './SoundToggle'
import { useProgress } from '../../hooks/useProgress'
import { cn } from '../../utils/cn'

export const NAV_ITEMS = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/dunia', label: 'Dunia', icon: Compass },
  { to: '/kamus', label: 'Kamus', icon: BookOpen },
  { to: '/progres', label: 'Progres', icon: Trophy },
  { to: '/bantuan', label: 'Bantuan', icon: LifeBuoy },
]

/** Bar atas: logo, tautan (layar lebar), dan total XP. */
export function TopBar() {
  const { xp } = useProgress()
  return (
    <header className="sticky top-0 z-40 border-b border-brand-200/60 bg-cloud-50/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-4 2xl:h-20 2xl:max-w-[1400px]">
        <Link to="/" aria-label="DigiQuest, ke Beranda" className="flex min-h-11 shrink-0 items-center"><Logo /></Link>
        <nav aria-label="Menu utama" className="hidden items-center gap-1 md:flex 2xl:gap-2">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => cn('flex min-h-11 items-center rounded-full px-4 font-bold transition 2xl:px-5', isActive ? 'bg-brand-600 text-white' : 'text-ink-soft hover:bg-brand-100')}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2"><SoundToggle /><XPChip xp={xp} /></div>
      </div>
    </header>
  )
}

/** Menu bawah untuk HP dan tablet kecil: mudah dijangkau ibu jari. */
export function BottomNav() {
  return (
    <nav aria-label="Menu utama" className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-200/60 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink to={to} end={end}
              className={({ isActive }) => cn('flex min-h-16 flex-col items-center justify-center gap-0.5 text-[11px] font-extrabold sm:text-xs', isActive ? 'text-brand-600' : 'text-ink-mute')}>
              {({ isActive }) => (
                <>
                  <span className={cn('grid h-8 w-11 place-items-center rounded-full transition sm:w-14', isActive && 'bg-brand-100')}><Icon size={20} aria-hidden /></span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
