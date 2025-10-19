"use client";

import RightSidebar from "@/features/right-sidebar/ui/RightSidebar";
import Search from "@/features/search/ui/Search";
import UniversalTable from "@/features/table/ui/UniversalTable";
import { useEntityStore } from "@/shared/store/entityStore";
import type { Dictionary, BaseEntity, EntityType, FieldDef } from "@/shared/types";
import { useMemo, useState } from "react";

type Props<T> = { dictionary: Dictionary<T> };

export default function EntityBrowser<T extends BaseEntity<EntityType>>({ dictionary }: Props<T>) {
  const { data, select } = useEntityStore();
  const [search, setSearch] = useState<string>("");

  // Pull rows for this dictionary type (narrowing with runtime type)
  const rows = data[dictionary.type as keyof typeof data] as unknown as T[];

  // Determine which keys are text fields based on the dictionary
  const textFieldKeys = useMemo(() => {
    return dictionary.fields
      .filter((f): f is FieldDef<T> & { type: "text" } => (f.type ?? "text") === "text")
      .map((f) => f.key);
  }, [dictionary.fields]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      textFieldKeys.some((k) => {
        const value = row[k];
        return typeof value === "string" && value.toLowerCase().includes(q);
      })
    );
  }, [rows, textFieldKeys, search]);

  const columns = dictionary.columns.map((c) => ({ key: c.key, title: c.title }));

  return (
    <div className="p-6 grid gap-3">
      <div className="flex items-center gap-3">
        <Search value={search} onChange={setSearch} />
      </div>

      <UniversalTable
        columns={columns as { key: keyof T; title: string }[]}
        data={filteredRows}
        onRowClick={(row) => select(row)}
      />

      {/* Backdrop & Sidebar controlled by store */}
      {(() => {
        const { ui, closeSidebar } = useEntityStore();
        return (
          <>
            {ui.sidebarOpen && (
              <button
                data-eb-backdrop
                onClick={closeSidebar}
                aria-label="Закрыть сайдбар"
                className="fixed inset-0 bg-black/40 z-40"
              />
            )}
            <RightSidebar dictionary={dictionary} />
          </>
        );
      })()}
    </div>
  );
}