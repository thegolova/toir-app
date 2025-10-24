import type { Dictionary, Product } from "@/shared/types";

export const PRODUCT_DICTIONARY: Dictionary<Product> = {
  id: "products",
  title: "Продукты",
  type: "PRODUCT",
  columns: [
    { key: "name", title: "Название" },
    { key: "code", title: "Код" },
    { key: "price", title: "Цена" },
    { key: "status", title: "Статус" },
  ] as const,
  fields: [
    { key: "name", label: "Название" },
    { key: "code", label: "Код" },
    { key: "price", label: "Цена" },
    { key: "status", label: "Статус" },
  ] as const,
  filters: [{ field: "status", type: "select", label: "Статус" }] as const,
};
