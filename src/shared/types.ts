export type EntityType = "SHIFT" | "BRIGADE";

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

export interface Brigade extends BaseEntity<"BRIGADE"> {
  name: string;
  code: string;
  leader?: string;
  unit?: string;
  status?: "active" | "inactive";
  updatedAt?: string;
}

/** Column/Field dictionary types for universal components */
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
};
