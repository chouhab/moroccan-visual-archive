import { ARCHIVE_CATEGORIES } from "../types";
import type { ArchiveCategory } from "../types";

interface CategoryFilterProps {
  selected: ArchiveCategory | "All";
  onSelect: (category: ArchiveCategory | "All") => void;
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  const options: Array<ArchiveCategory | "All"> = ["All", ...ARCHIVE_CATEGORIES];

  return (
    <nav className="category-filter" aria-label="Filter archive by category">
      {options.map((category) => (
        <button
          className={`category-chip${selected === category ? " is-active" : ""}`}
          key={category}
          type="button"
          aria-pressed={selected === category}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </nav>
  );
}
