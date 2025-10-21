"use client";
import { useMemo, useState, useEffect } from "react";
import { useEntityStore } from "@/shared/store/entityStore";
import type { Dictionary } from "@/shared/types";

type WithId = { id: string };
type Props<T extends Record<string, unknown> & WithId> = {
  dictionary: Dictionary<T>;
};

export default function RightSidebar<
  T extends Record<string, unknown> & WithId
>({ dictionary }: Props<T>) {
  const { selected, ui, closeSidebar, updateEntity } = useEntityStore();
  const [draft, setDraft] = useState<T | undefined>(undefined);

  const entity = draft;

  const fields = useMemo(() => dictionary.fields, [dictionary.fields]);

  const onChange = (key: string, value: unknown) => {
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  useEffect(() => {
    if (ui.sidebarOpen && selected?.entity) {
      setDraft(selected.entity as unknown as T);
    } else if (!ui.sidebarOpen) {
      setDraft(undefined);
    }
  }, [ui.sidebarOpen, selected]);

  const onSave = () => {
    if (selected?.entity && draft) {
      updateEntity(
        selected.type,
        selected.id,
        draft as unknown as Record<string, unknown>
      );
    }
    closeSidebar();
  };

  const onCancel = () => {
    closeSidebar();
  };

  if (!entity) return null;

  return (
    <aside
      className={`fixed right-0 top-0 h-full w-80 border-l bg-emerald-50/95 p-4 z-50 transition-transform duration-200 ${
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
              onChange={(e) => onChange(String(f.key), e.target.value)}
            />
          </label>
        ))}
      </form>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={onSave}
          className="px-3 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
        >
          Сохранить
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-2 rounded-lg border hover:bg-emerald-100"
        >
          Отмена
        </button>
      </div>
    </aside>
  );
}
