import { STATUS_FILTERS, type StatusFilter } from "@godwit/core";

const LABELS: Record<StatusFilter, string> = {
  all: "All",
  todo: "To do",
  doing: "Doing",
  done: "Done",
};

interface FilterTabsProps {
  value: StatusFilter;
  onChange: (filter: StatusFilter) => void;
}

export function FilterTabs({ value, onChange }: FilterTabsProps) {
  return (
    <div aria-label="Filter tasks" className="filter-tabs" role="tablist">
      {STATUS_FILTERS.map((filter) => (
        <button
          aria-selected={filter === value}
          className={filter === value ? "is-active" : undefined}
          key={filter}
          onClick={() => onChange(filter)}
          role="tab"
          type="button"
        >
          {LABELS[filter]}
        </button>
      ))}
    </div>
  );
}
