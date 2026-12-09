import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <Search aria-hidden="true" size={20} />
      <label className="sr-only" htmlFor="archive-search">
        Search the archive
      </label>
      <input
        id="archive-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search objects, regions, techniques…"
      />
      {value && (
        <button
          className="icon-button"
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}
