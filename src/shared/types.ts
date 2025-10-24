export type EntityType = "SHIFT" | "BRIGADE" | "PRODUCT";

export interface BaseEntity<TType extends EntityType> {
  id: string;
  type: TType;
}

/** SHIFT entity */
export interface Shift extends BaseEntity<"SHIFT"> {
  name: string;
  code: string;
  activity?: string;
  unit?: string;
  orgNodeId?: string;
  supervisor?: string;
  focus?: string;
  description?: string;
  status?: "active" | "inactive";
  updatedAt?: string;
}

/** BRIGADE entity */

export interface Brigade extends BaseEntity<"BRIGADE"> {
  fullName: string;
  shiftCode?: string;
  shiftName?: string;
  role?: string;
  group?: string;
  status?: "active" | "inactive" | "on_leave";
  phone?: string;
  updatedAt?: string;
}

export interface Product extends BaseEntity<"PRODUCT"> {
  name: string;
  code: string;
  price: number;
  status: "active" | "inactive";
}

/** Table & form types */
export type ColumnDef<T> = {
  key: keyof T;
  title: string;
};

export type FieldDef<T> = {
  key: keyof T;
  label: string;
  type?: "text" | "select" | "date";
};

export type Dictionary<T> = {
  id: string;
  title: string;
  type: EntityType;
  columns: readonly ColumnDef<T>[];
  fields: readonly FieldDef<T>[];
  // optional filters — see FilterDef below
  filters?: FiltersConfig<T>;
};

/** Filters */
export type SelectFilterDef<T> = {
  field: keyof T;
  type: "select" | "multiselect";
  label: string;
  options?: {
    label: string;
    value: T[keyof T] & (string | number | boolean);
  }[];
};

export type TextFilterDef<T> = {
  field: keyof T;
  type: "text";
  label: string;
};

export type DateRangeFilterDef<T> = {
  field: keyof T;
  type: "dateRange";
  label: string;
};

export type BooleanFilterDef<T> = {
  field: keyof T;
  type: "boolean";
  label: string;
};

export type NumberRangeFilterDef<T> = {
  field: keyof T;
  type: "numberRange";
  label: string;
};

export type FilterDef<T> =
  | SelectFilterDef<T>
  | TextFilterDef<T>
  | DateRangeFilterDef<T>
  | BooleanFilterDef<T>
  | NumberRangeFilterDef<T>;

export type FiltersConfig<T> = readonly FilterDef<T>[];

/** Canonical registry to keep store & UI strictly typed */
export interface EntityRegistry {
  SHIFT: Shift;
  BRIGADE: Brigade;
  PRODUCT: Product;
}

export type EntityMap = { [K in keyof EntityRegistry]: EntityRegistry[K][] };

export type Selected =
  | {
      [K in keyof EntityRegistry]: {
        type: K;
        id: string;
        entity: EntityRegistry[K];
      };
    }[keyof EntityRegistry]
  | null;
