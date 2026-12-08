import { Camera, Users, Globe, Coins, TriangleAlert } from 'lucide-react'
import PhoneFrame from './PhoneFrame'
import { Hot } from './Hot'

const ICONS = { camera: Camera, contacts: Users, internet: Globe }

/** Halaman unduh + dialog izin. Bagian yang bisa disentuh: url, app, p0, p1, ... */
export default function PermissionSimulation({ url, appName, claim, permissions }) {
  return (
    <PhoneFrame bodyClassName="bg-cloud-100">
      <Hot id="url" className="flex items-center gap-2 bg-white px-3 py-2 text-xs font-bold">
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-sun-100 px-2 py-0.5"><TriangleAlert size={12} aria-hidden />Tidak aman</span>
        <span className="truncate text-ink-soft">{url}</span>
      </Hot>
      <div className="space-y-3 p-3">
        <Hot id="app" className="flex items-center gap-3 rounded-2xl bg-white p-3">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sun-400 text-ink"><Coins size={30} aria-hidden /></span>
          <div className="leading-tight"><p className="font-black">{appName}</p><p className="text-xs font-bold text-ink-soft">{claim}</p></div>
          <span className="ml-auto rounded-full bg-brand-600 px-3 py-1.5 text-sm font-extrabold text-white" aria-hidden>Unduh</span>
        </Hot>
        <div className="space-y-2 rounded-2xl bg-white p-3 shadow-lift">
          <p className="font-extrabold">Izinkan aplikasi ini mengakses:</p>
          {permissions.map((p, i) => {
            const Icon = ICONS[p.icon]
            return <Hot key={p.label} id={`p${i}`} as="p" className="flex items-center gap-2 rounded-xl bg-cloud-100 px-3 py-2 font-bold"><Icon size={18} aria-hidden />{p.label}</Hot>
          })}
          <div className="grid grid-cols-2 gap-2 pt-1" aria-hidden>
            <span className="rounded-full bg-brand-100 py-2 text-center text-sm font-extrabold text-brand-700">Tolak</span>
            <span className="rounded-full bg-brand-600 py-2 text-center text-sm font-extrabold text-white">Izinkan</span>
          </div>
        </div>
      </div>
    </PhoneFrame>
  )
}
