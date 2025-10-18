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
  ui: { sidebarOpen: boolean };
  data: EntityMap;
  selected: Selected;
};

type Actions = {
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;
  select: <T extends BaseEntity<EntityType>>(row: T) => void;
  updateField: (key: string, value: unknown) => void;
  updateEntity: (type: EntityType, id: string, patch: Record<string, unknown>) => void;
};

const MOCK_SHIFTS: Shift[] = [
  {
    id: "s1",
    type: "SHIFT",
    name: "Смена А",
    code: "A-01",
    activity: "Электроцех",
    unit: "Цех №1",
    orgNodeId: "n12",
    supervisor: "И. Иванов",
    focus: "Плановые ремонты",
    description: "Дежурная бригада",
    status: "active",
    updatedAt: "2025-01-20 12:30",
  },
  {
    id: "s2",
    type: "SHIFT",
    name: "Смена Б",
    code: "B-02",
    activity: "Механоцех",
    unit: "Цех №2",
    orgNodeId: "n7",
    supervisor: "А. Смирнов",
    focus: "Аварийные заявки",
    description: "Бригада быстрого реагирования",
    status: "inactive",
    updatedAt: "2025-01-18 09:15",
  },
  {
    id: "s3",
    type: "SHIFT",
    name: "Смена В",
    code: "C-03",
    activity: "Энергетики",
    unit: "Цех №3",
    orgNodeId: "n1",
    supervisor: "В. Орлова",
    focus: "ПНР",
    description: "Пуско-наладочные работы",
    status: "active",
    updatedAt: "2024-12-29 16:50",
  },
];

const MOCK_BRIGADES: Brigade[] = [
  {
    id: "b1",
    type: "BRIGADE",
    name: "Бригада 1",
    code: "B1",
    leader: "Иванов",
    unit: "Цех 1",
    status: "active",
  },
  {
    id: "b2",
    type: "BRIGADE",
    name: "Бригада 2",
    code: "B2",
    leader: "Петров",
    unit: "Цех 2",
    status: "inactive",
  },
];

export const useEntityStore = create<State & Actions>((set, get) => ({
  data: { SHIFT: MOCK_SHIFTS, BRIGADE: MOCK_BRIGADES },
  selected: null,
  ui: { sidebarOpen: false },
  select: (row) =>
    set((state) => ({
      selected: { type: row.type, id: row.id, entity: row } as Selected,
      ui: { ...state.ui, sidebarOpen: true },
    })),
  openSidebar: () => set((state)=> ({ ui: { ...state.ui, sidebarOpen: true } })),
  closeSidebar: () => set((state)=> ({ ui: { ...state.ui, sidebarOpen: false } })),
  toggleSidebar: () => set((state)=> ({ ui: { ...state.ui, sidebarOpen: !state.ui.sidebarOpen } })),
  updateEntity: (type, id, patch) => set((state)=> {
    const list = state.data[type].map((it) => it.id === id ? ({ ...(it as Record<string, unknown>), ...(patch as Record<string, unknown>) } as Record<string, unknown>) : (it as Record<string, unknown>));
    const updated = list.find((it) => it.id === id)!;
    return { data: { ...state.data, [type]: list } as EntityMap, selected: { type, id, entity: updated } as Selected };
  }),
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
