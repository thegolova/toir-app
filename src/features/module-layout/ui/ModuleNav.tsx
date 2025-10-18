'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type NavItem = { id: string; title: string; href: string }
export default function ModuleNav({ items }: { items: ReadonlyArray<NavItem> }){
  const pathname = usePathname()
  return (
    <aside className="w-64 shrink-0 border-r bg-emerald-50/50 p-4 hidden md:flex md:flex-col">
      <div className="text-sm font-semibold text-emerald-900/80">Разделы</div>
      <nav className="mt-2 grid gap-1">
        {items.map(it => {
          const active = pathname === it.href
          return (
            <Link key={it.id} href={it.href} className={`px-3 py-2 rounded-lg transition ${active?'bg-emerald-600 text-white':'hover:bg-emerald-100 text-emerald-900'}`}>
              {it.title}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
