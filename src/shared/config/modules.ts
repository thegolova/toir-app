export const MAIN_MODULES = [
  { id: "toir", title: "ТОиР", href: "/toir" },
  { id: "module-2", title: "Модуль 2", href: "/module-2" },
  { id: "module-3", title: "Модуль 3", href: "/module-3" },
  { id: "module-4", title: "Модуль 4", href: "/module-4" },
  { id: "module-5", title: "Модуль 5", href: "/module-5" },
] as const;

export const TOIR_SECTIONS = [
  { id: "shifts", title: "Смены", href: "/toir/shifts" },
  { id: "brigades", title: "Бригады (тест)", href: "/toir/brigades" },
  { id: "section-3", title: "Раздел 3", href: "/toir/section-3" },
  { id: "section-4", title: "Раздел 4", href: "/toir/section-4" },
  { id: "section-5", title: "Раздел 5", href: "/toir/section-5" },
] as const;

export function getSectionsFor(moduleId: string) {
  if (moduleId === "toir") return TOIR_SECTIONS;
  return [
    { id: "section-1", title: "Раздел 1", href: `/${moduleId}/section-1` },
    { id: "section-2", title: "Раздел 2", href: `/${moduleId}/section-2` },
    { id: "section-3", title: "Раздел 3", href: `/${moduleId}/section-3` },
    { id: "section-4", title: "Раздел 4", href: `/${moduleId}/section-4` },
    { id: "section-5", title: "Раздел 5", href: `/${moduleId}/section-5` },
  ] as const;
}
