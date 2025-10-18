"use client";
import { useMemo } from "react";
import { useEntityStore } from "@/shared/store/entityStore";
import type { Dictionary } from "@/shared/types";

type WithId = { id: string };
type Props<T extends Record<string, unknown> & WithId> = {
  dictionary: Dictionary<T>;
};

export default function RightSidebar<
  T extends Record<string, unknown> & WithId
>({ dictionary }: Props<T>) {
  const { selected, updateField, ui, closeSidebar } = useEntityStore();
  const entity = selected?.entity as unknown as T | undefined;

  const fields = useMemo(() => dictionary.fields, [dictionary.fields]);

  if (!entity) {
    return (
      <aside className="w-80 shrink-0 border-l bg-emerald-50/50 p-4 hidden md:block" />
    );
  }

  return (
    <aside
      className={`w-80 shrink-0 border-l bg-emerald-50/50 p-4 hidden md:flex md:flex-col transition-transform duration-200 ${
        ui.sidebarOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="text-sm font-semibold text-emerald-900/80">
        Редактирование
      </div>
      <div className="mt-2 text-slate-600 text-sm">ID: {entity.id}</div>

      <form className="mt-4 grid gap-3">
        {fields.map((f) => (
          <label key={String(f.key)} className="grid gap-1">
            <span className="text-xs text-slate-600">{f.label}</span>
            <input
              className="rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-300 bg-white"
              value={String(
                (entity as Record<string, unknown>)[f.key as string] ?? ""
              )}
              onChange={(e) => updateField(String(f.key), e.target.value)}
            />
          </label>
        ))}
      </form>
    </aside>
  );
}
