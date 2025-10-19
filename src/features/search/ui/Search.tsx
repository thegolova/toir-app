"use client";

type SearchProps<T> = {
  value: string;
  onChange: (q: string) => void;
  placeholder?: string;
  className?: string;
};

export default function Search<T>({
  value,
  onChange,
  placeholder,
  className,
}: SearchProps<T>) {
  return (
    <div className={`w-full ${className}`}>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || "Поиск"}
        className="w-full max-w-xl px-3 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-emerald-500"
        aria-label="Поиск"
      />
    </div>
  );
}
