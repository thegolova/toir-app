"use client";
import MainNav from "./MainNav";
import ModuleNav from "./ModuleNav";
import WorkspaceHeader from "./WorkspaceHeader";
import RightSidebar from "@/features/right-sidebar/ui/RightSidebar";
import { SHIFT_DICTIONARY } from "@/shared/config/shift.dict";
import { usePathname } from "next/navigation";
import { getSectionsFor } from "@/shared/config/modules";

export default function ModuleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const parts = pathname.split("/").filter(Boolean);
  const moduleId = parts[0] || "";
  const sectionId = parts[1] || "";
  const sections = moduleId ? getSectionsFor(moduleId) : [];
  let title = "Главная страница";
  if (moduleId) {
    if (moduleId === "toir") {
      if (sectionId) {
        const sec = sections.find((s) => s.id === sectionId);
        title = sec ? sec.title : "ТОиР";
      } else title = "ТОиР";
    } else {
      title = moduleId.replace("-", " ").toUpperCase();
    }
  }

  return (
    <div className="min-h-[80vh] border rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-[16rem_16rem_1fr_20rem] bg-white">
      <MainNav />
      {moduleId ? (
        <ModuleNav items={sections} />
      ) : (
        <aside className="w-64 shrink-0 border-r bg-slate-50/40 p-4 hidden md:flex md:flex-col">
          <div className="text-sm text-slate-600">Выберите модуль слева</div>
        </aside>
      )}
      <div className="flex flex-col">
        <WorkspaceHeader title={title} />
        <div>{children}</div>
      </div>
      <RightSidebar dictionary={SHIFT_DICTIONARY} />
    </div>
  );
}
