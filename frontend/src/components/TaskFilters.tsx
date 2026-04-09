import { Select } from './Select';
import type { TaskPriority, TaskStatus } from '../types/task';

interface Props {
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  onStatusChange: (value: TaskStatus | 'all') => void;
  onPriorityChange: (value: TaskPriority | 'all') => void;
}

export function TaskFilters({ status, priority, onPriorityChange, onStatusChange }: Props) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <label className="text-sm font-medium text-slate-700">
        Status
        <Select
          aria-label="Filter by status"
          className="mt-1"
          value={status}
          onChange={(e) => onStatusChange(e.target.value as TaskStatus | 'all')}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </Select>
      </label>

      <label className="text-sm font-medium text-slate-700">
        Priority
        <Select
          aria-label="Filter by priority"
          className="mt-1"
          value={priority}
          onChange={(e) => onPriorityChange(e.target.value as TaskPriority | 'all')}
        >
          <option value="all">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </Select>
      </label>
    </div>
  );
}
