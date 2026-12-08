import { useEffect } from 'react'
import { Music, Volume2, VolumeX } from 'lucide-react'
import { startBgm, stopBgm, toggleBgm, toggleMuted, useBgm, useMuted } from '../../utils/sound'
import { cn } from '../../utils/cn'

export default function SoundToggle() {
  const muted = useMuted()
  const bgmOn = useBgm()

  useEffect(() => {
    const unlock = () => startBgm()
    const onVis = () => (document.hidden ? stopBgm() : startBgm())
    window.addEventListener('pointerdown', unlock, { once: true })
    window.addEventListener('keydown', unlock, { once: true })
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
      document.removeEventListener('visibilitychange', onVis)
      stopBgm()
    }
  }, [])

  return (
    <div className="flex items-center gap-1 sm:gap-1.5">
      <button
        type="button"
        onClick={toggleBgm}
        aria-pressed={bgmOn}
        aria-label={bgmOn ? 'Matikan musik latar' : 'Nyalakan musik latar'}
        title={bgmOn ? 'Musik latar aktif' : 'Musik latar mati'}
        className={cn(
          'relative grid h-10 w-10 shrink-0 place-items-center rounded-full shadow-soft transition hover:bg-brand-100 sm:h-11 sm:w-11',
          bgmOn ? 'bg-brand-100 text-brand-700' : 'bg-white text-ink-mute',
        )}
      >
        <Music size={19} aria-hidden />
        {!bgmOn && <span className="absolute h-0.5 w-6 rotate-45 rounded bg-ink-mute" aria-hidden />}
      </button>

      <button
        type="button"
        onClick={toggleMuted}
        aria-pressed={!muted}
        aria-label={muted ? 'Nyalakan efek suara' : 'Matikan efek suara'}
        title={muted ? 'Efek suara mati' : 'Efek suara aktif'}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-ink-soft shadow-soft transition hover:bg-brand-100 sm:h-11 sm:w-11"
      >
        {muted ? <VolumeX size={20} aria-hidden /> : <Volume2 size={20} aria-hidden />}
      </button>
    </div>
  )
}
