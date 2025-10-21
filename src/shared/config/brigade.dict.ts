import type { Dictionary, Brigade } from "@/shared/types";

export const BRIGADE_DICTIONARY: Dictionary<Brigade> = {
  id: "brigades",
  title: "Состав смены",
  type: "BRIGADE",
  columns: [
    { key: "fullName",  title: "ФИО" },
    { key: "shiftName", title: "Смена" },
    { key: "role",      title: "Роль" },
    { key: "group",     title: "Группа" },
    { key: "status",    title: "Статус" },
    { key: "phone",     title: "Контакты" },
    { key: "updatedAt", title: "Обновлено" },
  ] as const,
  fields: [
    { key: "fullName",  label: "ФИО",        type: "text" },
    { key: "shiftName", label: "Смена",      type: "text" },
    { key: "shiftCode", label: "Код смены",  type: "text" },
    { key: "role",      label: "Роль",       type: "text" },
    { key: "group",     label: "Группа",     type: "text" },
    { key: "status",    label: "Статус",     type: "text" },
    { key: "phone",     label: "Контакты",   type: "text" },
    { key: "updatedAt", label: "Обновлено",  type: "text" },
  ] as const,
  filters: [
    { field: "status",    type: "select", label: "Статус" },
    { field: "role",      type: "select", label: "Роль" },
    { field: "shiftName", type: "select", label: "Смена" },
    { field: "group",     type: "select", label: "Группа" },
  ] as const,
};
