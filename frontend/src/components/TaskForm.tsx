import { useEffect, useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { Select } from './Select';
import { TextArea } from './TextArea';
import type { Task, TaskPayload, TaskPriority, TaskStatus } from '../types/task';
import type { ApiError } from '../api/client';

interface Props {
  initial?: Task | null;
  onSubmit: (payload: TaskPayload) => Promise<void>;
  onCancel: () => void;
  submitting: boolean;
  error: ApiError | null;
}

const statuses: { value: TaskStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

const priorities: { value: TaskPriority; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export function TaskForm({ initial, onSubmit, onCancel, submitting, error }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('pending');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initial) {
      setTitle(initial.title);
      setDescription(initial.description ?? '');
      setStatus(initial.status);
      setPriority(initial.priority);
      setDueDate(initial.dueDate ? initial.dueDate.slice(0, 16) : '');
    }
  }, [initial]);

  useEffect(() => {
    if (error?.errors) {
      const mapped: Record<string, string> = {};
      Object.entries(error.errors).forEach(([key, messages]) => {
        mapped[key] = messages[0];
      });
      setFieldErrors(mapped);
    } else {
      setFieldErrors({});
    }
  }, [error]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: TaskPayload = {
      title,
      description: description || null,
      status,
      priority,
      due_date: dueDate ? new Date(dueDate).toISOString() : null,
    };
    await onSubmit(payload);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label className="text-sm font-medium text-slate-700">
          Title
          <Input
            aria-label="Task title"
            className="mt-1"
            value={title}
            maxLength={100}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>
        {fieldErrors.title && <p className="text-sm text-red-600">{fieldErrors.title}</p>}
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          Description
          <TextArea
            aria-label="Task description"
            className="mt-1"
            value={description}
            maxLength={500}
            rows={3}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        {fieldErrors.description && (
          <p className="text-sm text-red-600">{fieldErrors.description}</p>
        )}
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <label className="text-sm font-medium text-slate-700">
          Status
          <Select
            aria-label="Task status"
            className="mt-1 h-11"
            value={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
          >
            {statuses.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          {fieldErrors.status && <p className="text-sm text-red-600">{fieldErrors.status}</p>}
        </label>

        <label className="text-sm font-medium text-slate-700">
          Priority
          <Select
            aria-label="Task priority"
            className="mt-1 h-11"
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
          >
            {priorities.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          {fieldErrors.priority && <p className="text-sm text-red-600">{fieldErrors.priority}</p>}
        </label>

        <label className="text-sm font-medium text-slate-700">
          Due date
          <Input
            aria-label="Due date"
            className="mt-1 h-11"
            type="datetime-local"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          {fieldErrors.due_date && <p className="text-sm text-red-600">{fieldErrors.due_date}</p>}
        </label>
      </div>

      {error && !error.errors && (
        <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error.message}
        </div>
      )}

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={submitting} aria-label="Save task">
          {submitting ? 'Saving...' : initial ? 'Update task' : 'Create task'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel} aria-label="Cancel">
          Cancel
        </Button>
      </div>
    </form>
  );
}
