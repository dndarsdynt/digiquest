import { beforeEach, describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import SoundToggle from '../components/layout/SoundToggle'
import { reloadAudioPrefs, toggleBgm, toggleMuted } from '../utils/sound'

describe('Kontrol Musik Latar (Backsound) & Efek Suara', () => {
  beforeEach(() => {
    localStorage.clear()
    reloadAudioPrefs()
  })

  it('menampilkan tombol musik latar dan efek suara serta menyimpan preferensi', () => {
    render(
      <MemoryRouter>
        <SoundToggle />
      </MemoryRouter>,
    )

    const bgmBtn = screen.getByRole('button', { name: /Matikan musik latar/i })
    expect(bgmBtn).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(bgmBtn)
    expect(screen.getByRole('button', { name: /Nyalakan musik latar/i })).toHaveAttribute('aria-pressed', 'false')

    const sfxBtn = screen.getByRole('button', { name: /Matikan efek suara/i })
    expect(sfxBtn).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(sfxBtn)
    expect(screen.getByRole('button', { name: /Nyalakan efek suara/i })).toHaveAttribute('aria-pressed', 'false')
  })

  it('toggleBgm dan toggleMuted aman dipanggil tanpa AudioContext', () => {
    expect(() => {
      toggleBgm()
      toggleBgm()
      toggleMuted()
      toggleMuted()
    }).not.toThrow()
  })
})
