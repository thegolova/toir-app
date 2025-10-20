"use client";

import RightSidebar from "@/features/right-sidebar/ui/RightSidebar";
import QueryPanel from "@/features/query/ui/QueryPanel";
import UniversalTable from "@/features/table/ui/UniversalTable";
import { useEntityStore } from "@/shared/store/entityStore";
import type { Dictionary, BaseEntity, EntityType } from "@/shared/types";

type Props<T> = { dictionary: Dictionary<T> };

export default function EntityBrowser<T extends BaseEntity<EntityType>>({
  dictionary,
}: Props<T>) {
  const { data, select } = useEntityStore();
  const rows = data[dictionary.type as keyof typeof data] as unknown as T[];

  return (
    <div className="p-6 grid gap-3">
      <QueryPanel<T> data={rows} dictionary={dictionary} className="grid gap-3">
        {(finalRows) => (
          <UniversalTable
            columns={dictionary.columns as { key: keyof T; title: string }[]}
            data={finalRows}
            onRowClick={(row) => select(row)}
          />
        )}
      </QueryPanel>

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
