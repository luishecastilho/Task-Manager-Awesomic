import { Button } from './Button';
import { Input } from './Input';
import { Select } from './Select';
import type { TaskSortBy } from '../types/task';

interface Props {
  searchValue: string;
  onSearchChange: (value: string) => void;
  sortBy: TaskSortBy;
  onSortByChange: (value: TaskSortBy) => void;
  sortDirection: 'asc' | 'desc';
  onSortDirectionToggle: () => void;
}

const sortOptions: { value: TaskSortBy; label: string }[] = [
  { value: 'created_at', label: 'Created date' },
  { value: 'due_date', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
];

export function TaskToolbar({
  searchValue,
  onSearchChange,
  sortBy,
  onSortByChange,
  sortDirection,
  onSortDirectionToggle,
}: Props) {
  const sortDirectionLabel =
    sortDirection === 'asc' ? 'Sorted ascending' : 'Sorted descending';

  return (
    <div className="grid gap-3 md:grid-cols-[1.4fr,auto] lg:grid-cols-[1.6fr,auto]">
      <label className="text-sm font-medium text-slate-700">
        Search
        <Input
          aria-label="Search tasks"
          className="mt-1"
          placeholder="Title or description"
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <div className="flex flex-row items-end gap-1">
        <label className="text-sm font-medium text-slate-700">
          Sort by
          <Select
            aria-label="Sort tasks"
            className="mt-1 max-w-[12rem]"
            value={sortBy}
            onChange={(event) => onSortByChange(event.target.value as TaskSortBy)}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </label>
        <Button
          type="button"
          variant="secondary"
          className="mt-1 h-8 w-8 p-0 text-slate-700"
          onClick={onSortDirectionToggle}
          aria-label={`${sortDirectionLabel}. Toggle sort direction.`}
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5 -ml-2"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {sortDirection === 'asc' ? (
              <path d="M4 11l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d="M4 5l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </svg>
        </Button>
      </div>
    </div>
  );
}
