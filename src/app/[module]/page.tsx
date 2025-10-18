"use client";
import ModuleLayout from "@/features/module-layout/ui/ModuleLayout";
import { useParams } from "next/navigation";

export default function ModulePage() {
  const { module } = useParams<{ module: string }>();

  return (
    <ModuleLayout>
      <div className="p-6">
        <div className="rounded-2xl border p-6 bg-white">
          <h2 className="text-lg font-semibold">{module.toUpperCase()}</h2>
        </div>
      </div>
    </ModuleLayout>
  );
}
