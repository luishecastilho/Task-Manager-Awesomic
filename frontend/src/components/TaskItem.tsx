import { Button } from './Button';
import type { Task } from '../types/task';

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
}

const statusLabels: Record<Task['status'], string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
};

const priorityLabels: Record<Task['priority'], string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export function TaskItem({ task, onEdit, onDelete, onToggleComplete }: Props) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold text-slate-900">{task.title}</h3>
            <span
              className={`rounded-full px-2 py-1 text-xs font-medium text-white bg-status-${task.status}`}
              aria-label={`Status: ${statusLabels[task.status]}`}
            >
              {statusLabels[task.status]}
            </span>
            <span
              className={`rounded-full px-2 py-1 text-xs font-medium text-white bg-priority-${task.priority}`}
              aria-label={`Priority: ${priorityLabels[task.priority]}`}
            >
              {priorityLabels[task.priority]}
            </span>
          </div>
          {task.description && (
            <p className="mt-2 text-sm text-slate-700" aria-label="Task description">
              {task.description}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
            {task.dueDate && (
              <span aria-label="Due date">
                Due:{' '}
                {new Intl.DateTimeFormat(undefined, {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                }).format(new Date(task.dueDate))}
              </span>
            )}
            <span>
              Updated:{' '}
              {new Intl.DateTimeFormat(undefined, {
                dateStyle: 'medium',
                timeStyle: 'short',
              }).format(new Date(task.updatedAt))}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2 min-w-[140px]">
          {task.status !== 'completed' && (
            <Button
              aria-label="Mark completed"
              variant="primary"
              className="w-full text-center"
              onClick={() => onToggleComplete(task)}
            >
              Mark done
            </Button>
          )}
          <Button
            aria-label="Edit task"
            variant="secondary"
            className="w-full text-center"
            onClick={() => onEdit(task)}
          >
            Edit
          </Button>
          <Button
            aria-label="Delete task"
            variant="danger"
            className="w-full text-center"
            onClick={() => onDelete(task)}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
