"use client";
import { create } from "zustand";
import type { EntityType, Shift, Brigade, BaseEntity } from "@/shared/types";

type EntityMap = {
  SHIFT: Shift[];
  BRIGADE: Brigade[];
};

type Selected =
  | { type: "SHIFT"; id: string; entity: Shift }
  | { type: "BRIGADE"; id: string; entity: Brigade }
  | null;

type State = {
  data: EntityMap;
  selected: Selected;
};

type Actions = {
  select: <T extends BaseEntity<EntityType>>(row: T) => void;
  updateField: (key: string, value: unknown) => void;
};

const MOCK_SHIFTS: Shift[] = [
  { id: "s1", type: "SHIFT", name: "Смена А", code: "A", status: "active", updatedAt: "2024-01-01" },
  { id: "s2", type: "SHIFT", name: "Смена Б", code: "B", status: "inactive", updatedAt: "2024-02-01" },
];

const MOCK_BRIGADES: Brigade[] = [
  { id: "b1", type: "BRIGADE", name: "Бригада 1", code: "B1", leader: "Иванов", unit: "Цех 1", status: "active" },
  { id: "b2", type: "BRIGADE", name: "Бригада 2", code: "B2", leader: "Петров", unit: "Цех 2", status: "inactive" },
];

export const useEntityStore = create<State & Actions>((set, get) => ({
  data: { SHIFT: MOCK_SHIFTS, BRIGADE: MOCK_BRIGADES },
  selected: null,

  select: (row) => set({ selected: { type: row.type, id: row.id, entity: row } as Selected }),

  updateField: (key, value) =>
    set((state) => {
      const sel = state.selected;
      if (!sel) return state;

      const list = state.data[sel.type].map((it) =>
        it.id === sel.id ? { ...it, [key]: value } : it
      ) as EntityMap[typeof sel.type];

      const updated = list.find((it) => it.id === sel.id)! as Shift | Brigade;

      return {
        data: { ...state.data, [sel.type]: list } as EntityMap,
        selected: { ...sel, entity: updated } as Selected,
      };
    }),
}));
