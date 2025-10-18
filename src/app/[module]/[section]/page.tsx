"use client";
import ModuleLayout from "@/features/module-layout/ui/ModuleLayout";
import EntityBrowser from "@/features/entity-browser/ui/EntityBrowser";
import { SHIFT_DICTIONARY } from "@/shared/config/shift.dict";

export default function SectionPage({
  params,
}: {
  params: { module: string; section: string };
}) {
  const isToir = params.module === "toir";
  const dict =
    isToir && params.section === "shifts"
      ? SHIFT_DICTIONARY
      : null;
  return (
    <ModuleLayout>
      {dict ? (
        <EntityBrowser dictionary={dict} />
      ) : (
        <div className="p-6">
          <div className="rounded-2xl border p-6 bg-white">
            <h2 className="text-lg font-semibold">
              {params.module} · {params.section}
            </h2>
          </div>
        </div>
      )}
    </ModuleLayout>
  );
}
