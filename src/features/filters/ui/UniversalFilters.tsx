"use client";
import { useMemo, useState } from "react";
import type { FilterDef } from "@/shared/types";

type FiltersValue<T> = Partial<{
  [K in keyof T]:
    | string
    | number
    | boolean
    | { min?: number; max?: number }
    | { from?: string; to?: string }
    | (string | number | boolean)[];
}>;

type Option = { label: string; value: string | number | boolean };

function buildOptions<T extends Record<string, unknown>, K extends keyof T>(
  data: T[],
  field: K
): Option[] {
  const set = new Set<string | number | boolean>();
  for (const row of data) {
    const v = row[field];
    if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
      set.add(v);
    }
  }
  return Array.from(set).map((v) => ({ value: v, label: String(v) }));
}

const asStr = (v: unknown) => (v == null ? "" : String(v));
const isNum = (v: unknown): v is number => typeof v === "number" && !Number.isNaN(v);
const parseDate = (s?: string) => (s ? Date.parse(s) || Date.parse(s.replace(" ", "T")) : Number.NaN);

export default function UniversalFilters<T extends Record<string, unknown>>({
  data,
  filters,
  children,
  className,
}: {
  data: T[];
  filters: readonly FilterDef<T>[];
  children: (filtered: T[]) => React.ReactNode;
  className?: string;
}) {
  const [values, setValues] = useState<FiltersValue<T>>({});

  const hasActive = useMemo(() => {
    for (const k in values) {
      const v = (values as Record<string, unknown>)[k];
      if (v === undefined || v === "" || v === false) continue;
      if (Array.isArray(v) && v.length === 0) continue;
      if (typeof v === "object" && v !== null && Object.keys(v as object).length === 0) continue;
      return true;
    }
    return false;
  }, [values]);

  const filtered = useMemo(() => {
    if (!filters?.length) return data;
    return data.filter((row) => {
      for (const def of filters) {
        const raw = row[def.field as keyof T] as unknown;
        const val = values[def.field as keyof T] as unknown;

        switch (def.type) {
          case "select":
            if (val !== undefined && asStr(raw) !== asStr(val)) return false;
            break;
          case "multiselect": {
            const arr = val as (string | number | boolean)[] | undefined;
            if (arr && arr.length && !arr.map(asStr).includes(asStr(raw))) return false;
            break;
          }
          case "text": {
            const needle = asStr(val).toLowerCase();
            if (needle && (typeof raw !== "string" || !raw.toLowerCase().includes(needle))) return false;
            break;
          }
          case "boolean":
            if (typeof val === "boolean" && raw !== val) return false;
            break;
          case "numberRange": {
            const r = val as { min?: number; max?: number } | undefined;
            if (r) {
              const n = typeof raw === "number" ? (raw as number) : Number.NaN;
              if (isNum(r.min) && !(n >= r.min)) return false;
              if (isNum(r.max) && !(n <= r.max)) return false;
            }
            break;
          }
          case "dateRange": {
            const r = val as { from?: string; to?: string } | undefined;
            if (r && (r.from || r.to)) {
              const ts = typeof raw === "string" ? parseDate(raw) : Number.NaN;
              const from = parseDate(r.from);
              const to = parseDate(r.to);
              if (Number.isNaN(ts)) return false;
              if (!Number.isNaN(from) && ts < from) return false;
              if (!Number.isNaN(to) && ts > to) return false;
            }
            break;
          }
        }
      }
      return true;
    });
  }, [data, filters, values]);

  return (
    <div className={className}>
      <div className="flex flex-wrap items-end gap-3">
        {filters.map((def) => {
          const key = String(def.field);

          if (def.type === "select" || def.type === "multiselect") {
            const opts = ("options" in def && def.options?.length
              ? def.options
              : buildOptions(data, def.field)) as Option[];
            const multiple = def.type === "multiselect";
            const current = values[def.field];

            return (
              <label key={key} className="flex flex-col gap-1">
                <span className="text-sm text-slate-600">{def.label}</span>
                <select
                  multiple={multiple}
                  value={
                    multiple
                      ? ((current as (string | number | boolean)[]) ?? []).map(String)
                      : current === undefined ? "" : String(current as string | number | boolean)
                  }
                  onChange={(e) => {
                    if (multiple) {
                      const vals = Array.from(e.currentTarget.selectedOptions).map(o => o.value);
                      setValues((prev) => ({ ...prev, [def.field]: vals }));
                    } else {
                      const v = e.currentTarget.value;
                      setValues((prev) => ({ ...prev, [def.field]: v === "" ? undefined : v }));
                    }
                  }}
                  className="px-3 py-2 rounded-xl border bg-white min-w-48"
                >
                  {!multiple && <option value="">—</option>}
                  {opts.map((o) => (
                    <option key={String(o.value)} value={String(o.value)}>{o.label}</option>
                  ))}
                </select>
              </label>
            );
          }

          if (def.type === "text") {
            const current = (values[def.field] as string) ?? "";
            return (
              <label key={key} className="flex flex-col gap-1">
                <span className="text-sm text-slate-600">{def.label}</span>
                <input
                  type="text"
                  value={current}
                  onChange={(e) => setValues((prev) => ({ ...prev, [def.field]: e.currentTarget.value }))}
                  className="px-3 py-2 rounded-xl border"
                  placeholder="Содержит…"
                />
              </label>
            );
          }

          if (def.type === "boolean") {
            const current = (values[def.field] as boolean) ?? false;
            return (
              <label key={key} className="flex items-center gap-2 mt-6">
                <input
                  type="checkbox"
                  checked={!!current}
                  onChange={(e) => setValues((prev) => ({ ...prev, [def.field]: e.target.checked }))}
                  className="size-4"
                />
                <span className="text-sm text-slate-700">{def.label}</span>
              </label>
            );
          }

          if (def.type === "dateRange") {
            const current = (values[def.field] as { from?: string; to?: string }) ?? {};
            return (
              <div key={key} className="flex flex-col gap-1">
                <span className="text-sm text-slate-600">{def.label}</span>
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    value={current.from ?? ""}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [def.field]: { ...current, from: e.currentTarget.value || undefined } }))
                    }
                    className="px-3 py-2 rounded-xl border"
                  />
                  <span className="text-slate-400">—</span>
                  <input
                    type="date"
                    value={current.to ?? ""}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [def.field]: { ...current, to: e.currentTarget.value || undefined } }))
                    }
                    className="px-3 py-2 rounded-xl border"
                  />
                </div>
              </div>
            );
          }

          if (def.type === "numberRange") {
            const current = (values[def.field] as { min?: number; max?: number }) ?? {};
            return (
              <div key={key} className="flex flex-col gap-1">
                <span className="text-sm text-slate-600">{def.label}</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    inputMode="numeric"
                    value={current.min ?? ""}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        [def.field]: { ...current, min: e.currentTarget.value === "" ? undefined : Number(e.currentTarget.value) },
                      }))
                    }
                    className="px-3 py-2 rounded-xl border"
                    placeholder="мин"
                  />
                  <span className="text-slate-400">—</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    value={current.max ?? ""}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        [def.field]: { ...current, max: e.currentTarget.value === "" ? undefined : Number(e.currentTarget.value) },
                      }))
                    }
                    className="px-3 py-2 rounded-xl border"
                    placeholder="макс"
                  />
                </div>
              </div>
            );
          }

          return null;
        })}

        <button
          type="button"
          onClick={() => setValues({})}
          className="px-3 py-2 rounded-xl border hover:bg-emerald-50"
          disabled={!hasActive}
          aria-disabled={!hasActive}
          title="Сбросить фильтры"
        >
          Сбросить фильтры
        </button>
      </div>

      <div className="mt-2">{children(filtered)}</div>
    </div>
  );
}
