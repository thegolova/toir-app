"use client";
import UniversalSearch from "@/features/search/ui/UniversalSearch";
import UniversalFilters from "@/features/filters/ui/UniversalFilters";
import type { Dictionary } from "@/shared/types";

type Props<T extends Record<string, unknown>> = {
  data: T[];
  dictionary: Dictionary<T>;
  className?: string;
  children: (rows: T[]) => React.ReactNode;
};

export default function QueryPanel<T extends Record<string, unknown>>({
  data,
  dictionary,
  className,
  children,
}: Props<T>) {
  return (
    <div className={className}>
      <UniversalSearch<T> data={data} fields={dictionary.fields}>
        {(rowsBySearch) =>
          (dictionary.filters?.length ?? 0) > 0 ? (
            <UniversalFilters<T> data={rowsBySearch} filters={dictionary.filters!}>
              {(rowsFinal) => children(rowsFinal)}
            </UniversalFilters>
          ) : (
            children(rowsBySearch)
          )
        }
      </UniversalSearch>
    </div>
  );
}
