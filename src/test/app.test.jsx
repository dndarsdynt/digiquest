import { beforeEach, describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import InteractiveChallenge from '../components/quiz/InteractiveChallenge'
import { reloadProgressFromStorage, resetProgress, completeMission } from '../hooks/useProgress'

function renderAt(route) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  )
}

describe('Integrasi Halaman & Alur Utama DigiQuest', () => {
  beforeEach(() => {
    localStorage.clear()
    reloadProgressFromStorage()
    resetProgress()
  })

  it('halaman Beranda tampil tanpa tombol Dengarkan dan menampilkan tautan fitur baru', () => {
    renderAt('/')
    expect(screen.getByText(/Jelajahi Dunia Digital dengan Aman!/i)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Dengarkan/i })).not.toBeInTheDocument()
    expect(screen.getByText(/Kamus Mini Digital/i)).toBeInTheDocument()
    expect(screen.getByText(/Pre-Test & Post-Test/i)).toBeInTheDocument()
    expect(screen.getByText(/Panduan Guru & Ortu/i)).toBeInTheDocument()
  })

  it('menampilkan tombol Mainkan Lagi pada misi yang sudah selesai di MissionList', () => {
    completeMission('sec-01', 3, 10, 1)
    renderAt('/dunia/security')
    expect(screen.getByRole('link', { name: /Mainkan lagi Link Hadiah Gratis/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Lihat pembahasan Link Hadiah Gratis/i })).toBeInTheDocument()
  })

  it('halaman Kamus Mini Digital dapat memfilter dan mencari istilah', () => {
    renderAt('/kamus')
    expect(screen.getByText(/Kode OTP/i)).toBeInTheDocument()
    const searchInput = screen.getByLabelText(/Cari istilah di kamus/i)
    fireEvent.change(searchInput, { target: { value: 'hoaks' } })
    expect(screen.getByText(/Hoaks \(Berita Bohong\)/i)).toBeInTheDocument()
    expect(screen.queryByText(/Kode OTP/i)).not.toBeInTheDocument()
  })

  it('misi sec-02 melewati Mode Selidiki -> Latihan Password -> Pertanyaan Kuis', () => {
    completeMission('sec-01', 3, 10, 1)
    renderAt('/misi/sec-02')

    expect(screen.getByText(/Selidiki dulu!/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Lewati penyelidikan/i }))

    expect(screen.getByText(/Latihan Praktik: Buat Password Kuat/i)).toBeInTheDocument()
    const input = screen.getByLabelText(/Coba ketik contoh password aman/i)
    fireEvent.change(input, { target: { value: 'BintangBiru!2026' } })

    const nextBtn = screen.getByRole('button', { name: /Lanjut ke Pertanyaan/i })
    expect(nextBtn).not.toBeDisabled()
    fireEvent.click(nextBtn)

    expect(screen.getByText(/Apa tindakan paling aman\?/i)).toBeInTheDocument()
  })

  it('rute tidak dikenal menampilkan halaman 404 ramah anak', () => {
    renderAt('/halaman-ngawur')
    expect(screen.getByText(/Halaman Tidak Ditemukan/i)).toBeInTheDocument()
  })

  it('dapat menyelesaikan misi sec-01 melalui Latihan Pilah Pesan dan menampilkan pembahasan sebagai pop-up modal', () => {
    renderAt('/misi/sec-01')
    fireEvent.click(screen.getByRole('button', { name: /Lewati penyelidikan/i }))
    expect(screen.getByText(/Latihan Praktik: Pilah Pesan Aman atau Jebakan/i)).toBeInTheDocument()
    const dangerButtons = screen.getAllByRole('button', { name: /^Berbahaya$/i })
    const safeButtons = screen.getAllByRole('button', { name: /^Aman$/i })
    fireEvent.click(dangerButtons[0])
    fireEvent.click(safeButtons[1])
    fireEvent.click(dangerButtons[2])
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Pertanyaan/i }))

    fireEvent.click(screen.getByText(/Mengabaikan pesan dan memberi tahu orang tua/i))
    fireEvent.click(screen.getByRole('button', { name: /Periksa Jawaban/i }))
    const dialog = screen.getByRole('dialog', { name: /Jawabanmu Benar!/i })
    expect(dialog).toBeInTheDocument()
    expect(screen.getByText(/Hebat! Jawabanmu benar!/i)).toBeInTheDocument()
    expect(dialog).toHaveTextContent(/Lihat Hasil Misi/i)
    expect(screen.queryByRole('button', { name: /Dengarkan/i })).not.toBeInTheDocument()
  })

  it('latihan interaktif permissions, reply, dan order dapat diselesaikan', () => {
    const donePerm = { called: false }
    const { unmount: u1 } = render(
      <InteractiveChallenge
        challenge={{
          type: 'permissions',
          prompt: 'Saring izin:',
          items: [
            { id: 'cam', label: 'Kamera', allow: false, reason: 'Tidak perlu' },
            { id: 'net', label: 'Internet', allow: true, reason: 'Perlu' },
          ],
        }}
        onComplete={() => { donePerm.called = true }}
        onSkip={() => {}}
      />,
    )
    fireEvent.click(screen.getAllByRole('button', { name: 'Tolak' })[0])
    fireEvent.click(screen.getAllByRole('button', { name: 'Izinkan' })[1])
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Pertanyaan/i }))
    expect(donePerm.called).toBe(true)
    u1()

    const doneReply = { called: false }
    const { unmount: u2 } = render(
      <InteractiveChallenge
        challenge={{
          type: 'reply',
          prompt: 'Pilih balasan:',
          sender: 'Teman',
          incoming: 'Halo',
          choices: [
            { id: 'a', text: 'Balasan kasar', safe: false, feedback: 'Kurang tepat' },
            { id: 'b', text: 'Balasan sopan', safe: true, feedback: 'Bagus!' },
          ],
        }}
        onComplete={() => { doneReply.called = true }}
        onSkip={() => {}}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Balasan sopan' }))
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Pertanyaan/i }))
    expect(doneReply.called).toBe(true)
    u2()

    const doneOrder = { called: false }
    render(
      <InteractiveChallenge
        challenge={{
          type: 'order',
          prompt: 'Urutkan:',
          steps: [
            { id: 's2', text: 'Langkah dua', order: 2 },
            { id: 's1', text: 'Langkah satu', order: 1 },
          ],
        }}
        onComplete={() => { doneOrder.called = true }}
        onSkip={() => {}}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: /Langkah satu/i }))
    fireEvent.click(screen.getByRole('button', { name: /Langkah dua/i }))
    fireEvent.click(screen.getByRole('button', { name: /Lanjut ke Pertanyaan/i }))
    expect(doneOrder.called).toBe(true)
  })
})
