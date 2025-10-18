import type { Dictionary, Brigade } from "@/shared/types";

export const BRIGADE_DICTIONARY: Dictionary<Brigade> = {
  id: "brigades",
  title: "Бригады",
  type: "BRIGADE",
  columns: [
    { key: "description", title: "Описание" },
    { key: "name",      title: "Название" },
    { key: "code",      title: "Код" },
    { key: "leader",    title: "Бригадир" },
    { key: "unit",      title: "Цех" },
    { key: "status",    title: "Статус" },
    { key: "updatedAt", title: "Обновлено" },
  ],
  fields: [
    { key: "name",      label: "Название" },
    { key: "code",      label: "Код" },
    { key: "leader",    label: "Бригадир" },
    { key: "unit",      label: "Цех" },
    { key: "status",    label: "Статус" },
    { key: "updatedAt", label: "Обновлено" },
  ],
};
