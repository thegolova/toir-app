'use client'
export default function WorkspaceHeader({ title }:{ title:string }){
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-white/80 backdrop-blur px-6 py-3">
      <h1 className="text-xl font-semibold">{title}</h1>
    </header>
  )
}
