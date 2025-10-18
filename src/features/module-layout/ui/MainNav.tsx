'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MAIN_MODULES } from '@/shared/config/modules'

export default function MainNav(){
  const pathname = usePathname()
  return (
    <aside className="hidden lg:flex w-56 shrink-0 flex-col gap-2 p-4 border-r bg-slate-50">
      <div className="text-sm font-semibold text-slate-600">Навигация</div>
      <nav className="mt-2 grid gap-1">
        {MAIN_MODULES.map(m => {
          const active = pathname.startsWith(m.href)
          return (
            <Link key={m.id} href={m.href} className={`px-3 py-2 rounded-lg transition ${active?'bg-slate-900 text-white':'hover:bg-slate-100'}`}>
              {m.title}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
