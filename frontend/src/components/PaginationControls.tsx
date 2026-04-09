import { Button } from './Button';
import { Select } from './Select';
import type { PaginationMeta } from '../types/task';

const perPageOptions = [5, 10, 20, 50];

interface Props {
  meta: PaginationMeta | null;
  currentPage: number;
  onPageChange: (page: number) => void;
  perPage: number;
  onPerPageChange: (value: number) => void;
}

export function PaginationControls({
  meta,
  currentPage,
  onPageChange,
  perPage,
  onPerPageChange,
}: Props) {
  if (!meta) {
    return null;
  }

  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= meta.last_page;

  const rangeText =
    meta.total === 0
      ? 'No tasks found.'
      : `Showing ${meta.from ?? 0}-${meta.to ?? 0} of ${meta.total} tasks.`;
  const hasTasks = meta.total > 0;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
      <p>{rangeText}</p>
      <div className="flex flex-wrap items-center gap-2">
        <label className="text-sm font-medium text-slate-700">
          <Select
            aria-label="Tasks per page"
            className="mt-1 max-w-[7rem]"
            value={perPage}
            onChange={(event) => onPerPageChange(Number(event.target.value))}
          >
            {perPageOptions.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </Select>
        </label>
        {hasTasks && (
          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={isFirstPage}
            >
              Previous
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={isLastPage}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
