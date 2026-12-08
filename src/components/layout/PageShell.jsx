import { Outlet } from 'react-router-dom'
import { TopBar, BottomNav } from './Navbar'

export default function PageShell() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-cloud-50 to-cloud-100">
      <TopBar />
      <main className="mx-auto max-w-6xl px-3 pb-24 pt-4 sm:px-4 md:pb-8 md:pt-5 2xl:max-w-[1400px]"><Outlet /></main>
      <BottomNav />
    </div>
  )
}
