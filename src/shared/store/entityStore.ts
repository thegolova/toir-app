"use client";
import { create } from "zustand";
import type { EntityMap, Selected, EntityRegistry } from "@/shared/types";

type State = {
  ui: { sidebarOpen: boolean };
  data: EntityMap;
  selected: Selected;
};

type Actions = {
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;
  select: <K extends keyof EntityRegistry>(row: EntityRegistry[K]) => void;
  updateEntity: <
    K extends keyof EntityRegistry,
    P extends keyof EntityRegistry[K]
  >(
    key: P,
    value: EntityRegistry[K][P]
  ) => void;
};

export const useEntityStore = create<State & Actions>((set, get) => ({
  ui: { sidebarOpen: false },
  data: {
    SHIFT: [
      {
        id: "s1",
        type: "SHIFT",
        name: "Смена А",
        code: "A-01",
        activity: "Сборочный цех",
        unit: "Цех №1",
        orgNodeId: "n3",
        supervisor: "И. Иванов",
        focus: "Плановые работы",
        description: "Бригада плановых работ",
        status: "active",
        updatedAt: "2025-01-20 10:30",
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
        activity: "Электроцех",
        unit: "Цех №3",
        orgNodeId: "n9",
        supervisor: "П. Соколов",
        focus: "Электрооборудование",
        description: "Электроучасток",
        status: "active",
        updatedAt: "2025-01-22 14:05",
      },
    ],
    BRIGADE: [
      {
        id: "b1",
        type: "BRIGADE",
        fullName: "Петров Пётр Петрович",
        shiftCode: "A-01",
        shiftName: "Смена А",
        role: "Электромонтер",
        group: "Электроучасток",
        status: "active",
        phone: "+7 (900) 111-22-33",
        updatedAt: "2025-01-21 09:00",
      },
      {
        id: "b2",
        type: "BRIGADE",
        fullName: "Сидорова Анна Викторовна",
        shiftCode: "B-02",
        shiftName: "Смена Б",
        role: "Мастер",
        group: "Механоучасток",
        status: "inactive",
        phone: "+7 (900) 222-33-44",
        updatedAt: "2025-01-18 16:40",
      },
      {
        id: "b3",
        type: "BRIGADE",
        fullName: "Иванов Иван Иванович",
        shiftCode: "A-01",
        shiftName: "Смена А",
        role: "Слесарь",
        group: "Сборочный участок",
        status: "active",
        phone: "+7 (900) 333-44-55",
        updatedAt: "2025-01-20 12:10",
      },
      {
        id: "b4",
        type: "BRIGADE",
        fullName: "Кузнецов Олег Сергеевич",
        shiftCode: "C-03",
        shiftName: "Смена В",
        role: "Электромонтер",
        group: "Электроучасток",
        status: "on_leave",
        phone: "+7 (900) 444-55-66",
        updatedAt: "2025-01-10 08:20",
      },
    ],
    PRODUCT: [
      {
        id: "p1",
        type: "PRODUCT",
        name: "Кофеварка",
        code: "CF-100",
        price: 4990,
        status: "active",
      },
      {
        id: "p2",
        type: "PRODUCT",
        name: "Чайник",
        code: "KT-200",
        price: 2990,
        status: "inactive",
      },
      {
        id: "p3",
        type: "PRODUCT",
        name: "Тостер",
        code: "TS-300",
        price: 2590,
        status: "active",
      },
    ],
  },
  selected: null,

  openSidebar: () => set((s) => ({ ui: { ...s.ui, sidebarOpen: true } })),
  closeSidebar: () => set((s) => ({ ui: { ...s.ui, sidebarOpen: false } })),
  toggleSidebar: () =>
    set((s) => ({ ui: { ...s.ui, sidebarOpen: !s.ui.sidebarOpen } })),

  select: (row) =>
    set(() => ({
      selected: { type: row.type, id: row.id, entity: row } as Selected,
      ui: { sidebarOpen: true },
    })),

  updateEntity: (key, value) =>
    set((state) => {
      const sel = state.selected;
      if (!sel) return state;

      const list = state.data[sel.type].map((it) =>
        it.id === sel.id ? { ...it, [key as string]: value } : it
      ) as EntityMap[typeof sel.type];

      const updated = list.find(
        (it) => it.id === sel.id
      )! as import("@/shared/types").EntityRegistry[typeof sel.type];

      return {
        data: { ...state.data, [sel.type]: list } as EntityMap,
        selected: { ...sel, entity: updated } as Selected,
      };
    }),
}));
