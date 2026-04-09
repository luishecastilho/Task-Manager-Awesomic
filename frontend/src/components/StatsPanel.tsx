import type { TaskStats } from '../types/task';

interface Props {
  stats: TaskStats | null;
}

export function StatsPanel({ stats }: Props) {
  if (!stats) {
    return null;
  }

  const items = [
    { label: 'Pending', value: stats.byStatus.pending, color: 'bg-status-pending' },
    { label: 'In Progress', value: stats.byStatus.in_progress, color: 'bg-status-in_progress' },
    { label: 'Completed', value: stats.byStatus.completed, color: 'bg-status-completed' },
    { label: 'Low Priority', value: stats.byPriority.low, color: 'bg-priority-low' },
    { label: 'Medium Priority', value: stats.byPriority.medium, color: 'bg-priority-medium' },
    { label: 'High Priority', value: stats.byPriority.high, color: 'bg-priority-high' },
  ];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Dashboard</h2>
      <p className="text-sm text-slate-600">Total tasks: {stats.totalTasks}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-md border border-slate-100 bg-slate-50 px-3 py-2 text-sm"
          >
            <span className="text-slate-700">{item.label}</span>
            <span className={`rounded-full px-2 py-1 text-xs font-semibold text-white ${item.color}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
