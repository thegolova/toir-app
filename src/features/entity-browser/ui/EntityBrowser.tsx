"use client";

import { useEntityStore } from "@/shared/store/entityStore";
import type { Dictionary, BaseEntity, EntityType } from "@/shared/types";

type Props<T> = { dictionary: Dictionary<T> };

export default function EntityBrowser<T extends BaseEntity<EntityType>>({ dictionary }: Props<T>) {
  const { data, select } = useEntityStore();
  const rows = data[dictionary.type as keyof typeof data] as unknown as T[];

  return (
    <div className="p-6 grid gap-3">
      Table
    </div>
  );
}
