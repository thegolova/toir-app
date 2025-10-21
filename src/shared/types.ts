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


export interface Brigade extends BaseEntity<"BRIGADE"> {
  fullName: string;           // ФИО
  shiftCode?: string;         // Смена (код)
  shiftName?: string;         // Смена (название)
  role?: string;              // Роль: мастер, электромонтер и т.п.
  group?: string;             // Группа/участок
  status?: "active" | "inactive" | "on_leave";
  phone?: string;
  updatedAt?: string;         // YYYY-MM-DD HH:mm
}

// Регистр всех сущностей проекта для строгой типизации стора/универсальных компонентов
export interface EntityRegistry {
  SHIFT: Shift;
  BRIGADE: Brigade;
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
