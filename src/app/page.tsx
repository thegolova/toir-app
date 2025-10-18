'use client'
import ModuleLayout from '@/features/module-layout/ui/ModuleLayout'

export default function Home() {
  return (
    <ModuleLayout>
      <div className="p-6">
        <div className="rounded-2xl border p-6 bg-white">
          <h2 className="text-lg font-semibold">Home page</h2>
        </div>
      </div>
    </ModuleLayout>
  )
}
