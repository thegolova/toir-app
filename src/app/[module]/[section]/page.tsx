"use client";
import ModuleLayout from "@/features/module-layout/ui/ModuleLayout";
import EntityBrowser from "@/features/entity-browser/ui/EntityBrowser";
import { SHIFT_DICTIONARY } from "@/shared/config/shift.dict";
import { useParams } from "next/navigation";
import { BRIGADE_DICTIONARY } from "@/shared/config/brigade.dict";

export default function SectionPage() {
  const { module, section } = useParams<{ module: string; section: string }>();
  const isToir = module === "toir";
  const dict =
    isToir && section === "shifts"
      ? SHIFT_DICTIONARY
      : isToir && section === "brigades"
      ? BRIGADE_DICTIONARY
      : null;

  return (
    <ModuleLayout>
      {dict ? (
        <EntityBrowser dictionary={dict} />
      ) : (
        <div className="p-6">
          <div className="rounded-2xl border p-6 bg-white">
            <h2 className="text-lg font-semibold">
              {module} · {section}
            </h2>
          </div>
        </div>
      )}
    </ModuleLayout>
  );
}
