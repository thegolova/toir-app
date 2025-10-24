"use client";
import ModuleLayout from "@/features/module-layout/ui/ModuleLayout";
import EntityBrowser from "@/features/entity-browser/ui/EntityBrowser";
import { SHIFT_DICTIONARY } from "@/shared/config/shift.dict";
import { BRIGADE_DICTIONARY } from "@/shared/config/brigade.dict";
import { useParams } from "next/navigation";
import { PRODUCT_DICTIONARY } from "@/shared/config/product.dict";

export default function SectionPage() {
  const { module, section } = useParams<{ module: string; section: string }>();
  const isToir = module === "toir";
  
  let dict = null;
  if (isToir) {
    switch (section) {
      case "shifts":
        dict = SHIFT_DICTIONARY;
        break;
      case "brigades":
        dict = BRIGADE_DICTIONARY;
        break;
      case "products":
        dict = PRODUCT_DICTIONARY;
        break;
      default:
        dict = null;
    }
  }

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
