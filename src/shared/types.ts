export type EntityType = "SHIFT";

export interface BaseEntity<TType extends EntityType> {
  id: string;
  type: TType;
}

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


/* Column dictionary types for universal components */
export type ColumnDef<T> = {
  key: keyof T;
  title: string;
};

/* Field dictionary types for universal components */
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
  filters: readonly FilterDef<T>[];
};

export type SelectFilterDef<T> = {
  field: keyof T;
  type: "select" | "multiselect";
  label: string;
  options?: { label: string; value: T[keyof T] & (string | number | boolean) }[];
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
