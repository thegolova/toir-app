import type { Dictionary, Shift } from "@/shared/types";
export const SHIFT_DICTIONARY: Dictionary<Shift> = {
  id: "shifts",
  title: "Смены",
  type: "SHIFT",
  columns: [
    { key: "description", title: "Описание" },
    { key: "name", title: "Название" },
    { key: "code", title: "Код" },
    { key: "activity", title: "Деятельность" },
    { key: "unit", title: "Цех" },
    { key: "supervisor", title: "Ответственный" },
    { key: "status", title: "Статус" },
    { key: "updatedAt", title: "Обновлено" },
  ],
  fields: [
    { key: "name", label: "Название" },
    { key: "code", label: "Код" },
    { key: "activity", label: "Деятельность" },
    { key: "unit", label: "Цех" },
    { key: "supervisor", label: "Ответственный" },
    { key: "status", label: "Статус" },
    { key: "updatedAt", label: "Обновлено" },
    { key: "description", label: "Описание" },
  ],
  filters: [
    { field: "status", type: "select", label: "Статус" },
    { field: "unit", type: "select", label: "Цех" },
  ],
};
