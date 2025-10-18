"use client";
export default function UniversalTable<T extends { id?: string | number }>({
  columns,
  data,
  onRowClick,
}: {
  columns: { key: keyof T; title: string }[];
  data: T[];
  onRowClick?: (row: T) => void;
}) {
  console.log("columns", columns);
  console.log("data", data);

  return (
    <div className="overflow-auto rounded-xl border">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr className="text-left">
            {columns.map((c) => (
              <th
                key={String(c.key)}
                className="px-3 py-2 font-medium border-b"
              >
                {c.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data && data.length ? (
            data.map((row, idx) => (
              <tr
                key={String(row?.id ?? idx)}
                className="hover:bg-slate-50 cursor-pointer"
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((c) => (
                  <td
                    key={String(c.key)}
                    className="px-3 py-2 border-b align-top whitespace-normal break-words"
                  >
                    {String(row[c.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                className="px-3 py-12 text-center text-slate-500"
                colSpan={columns.length}
              >
                Empty table
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
