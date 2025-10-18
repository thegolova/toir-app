"use client";

import RightSidebar from "@/features/right-sidebar/ui/RightSidebar";
import UniversalTable from "@/features/table/ui/UniversalTable";
import { useEntityStore } from "@/shared/store/entityStore";
import type { Dictionary, BaseEntity, EntityType } from "@/shared/types";

type Props<T> = { dictionary: Dictionary<T> };

export default function EntityBrowser<T extends BaseEntity<EntityType>>({ dictionary }: Props<T>) {
  const { data, select } = useEntityStore();
  const rows = data[dictionary.type as keyof typeof data] as unknown as T[];

  return (
    <div className="p-6 grid gap-3">
      <UniversalTable
        columns={dictionary.columns as { key: keyof T; title: string }[]}
        data={rows}
        onRowClick={(row) => select(row)}
      />

      {(() => { 
        const { ui, closeSidebar } = useEntityStore(); 
        return (
          <>
            {ui.sidebarOpen && (
              <button data-eb-backdrop onClick={closeSidebar} aria-label="Закрыть сайдбар" className="fixed inset-0 bg-black/40 z-40" />
            )}
            <RightSidebar dictionary={dictionary} />
          </>
        );
      })()}

    </div>
  );
}
