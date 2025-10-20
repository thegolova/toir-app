"use client";
import { useMemo, useState } from "react";
import type { FieldDef } from "@/shared/types";

type Props<T> = {
  data: T[];
  fields: readonly FieldDef<T>[];
  placeholder?: string;
  className?: string;
  children: (filtered: T[]) => React.ReactNode;
};

export default function UniversalSearch<T extends Record<string, unknown>>({
  data,
  fields,
  placeholder,
  className,
  children,
}: Props<T>) {
  const [query, setQuery] = useState<string>("");

  const textKeys = useMemo<(keyof T)[]>(() => {
    return fields
      .filter((f) => (f.type ?? "text") === "text")
      .map((f) => f.key) as (keyof T)[];
  }, [fields]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data;
    return data.filter((row) =>
      textKeys.some((k) => {
        const v = row[k];
        return typeof v === "string" && v.toLowerCase().includes(q);
      })
    );
  }, [data, textKeys, query]);

  const ph = useMemo(() => {
    if (placeholder) return placeholder;
    const labels = fields.filter((f) => (f.type ?? "text") === "text").map((f) => f.label);
    const basis = labels.slice(0, 5).join(", ");
    return basis ? `Поиск по: ${basis}…` : "Поиск…";
  }, [fields, placeholder]);

  return (
    <div className={className}>
      <div className="flex items-center gap-3 mb-2">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={ph}
          className="w-full max-w-xl px-3 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-emerald-500"
          aria-label="Поиск"
        />
        <button
          type="button"
          onClick={() => setQuery("")}
          className="px-3 py-2 rounded-xl border hover:bg-emerald-50"
          disabled={!query}
          aria-disabled={!query}
          title="Сбросить поиск"
        >
          Сброс
        </button>
      </div>
      {children(filtered)}
    </div>
  );
}
