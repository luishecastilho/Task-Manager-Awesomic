import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  createTask,
  deleteTask,
  getStats,
  getTasks,
  updateTask,
} from '../api/tasks';
import type {
  Task,
  TaskPayload,
  TaskStats,
  TaskStatus,
  TaskPriority,
  TaskSortBy,
  TaskUpdatePayload,
  PaginationMeta,
} from '../types/task';
import type { ApiError } from '../api/client';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | 'all'>('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<TaskSortBy>('created_at');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const filters = {
        status: statusFilter !== 'all' ? statusFilter : undefined,
        priority: priorityFilter !== 'all' ? priorityFilter : undefined,
        search: search || undefined,
        sort_by: sortBy,
        sort_direction: sortDirection,
        page,
        per_page: perPage,
      };

      const [tasksResponse, statsResponse] = await Promise.all([
        getTasks(filters),
        getStats(),
      ]);

      setTasks(tasksResponse.data);
      setStats(statsResponse);
      setMeta(tasksResponse.meta);
    } catch (err) {
      setError(err as ApiError);
    } finally {
      setLoading(false);
    }
  }, [
    perPage,
    page,
    priorityFilter,
    search,
    sortBy,
    sortDirection,
    statusFilter,
  ]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    setPage(1);
  }, [statusFilter, priorityFilter, search, sortBy, sortDirection, perPage]);

  const create = useCallback(
    async (payload: TaskPayload) => {
      setError(null);
      try {
        const task = await createTask(payload);
        setTasks((prev) => [task, ...prev]);
        void load();
        return task;
      } catch (err) {
        setError(err as ApiError);
        throw err;
      }
    },
    [load],
  );

  const update = useCallback(
    async (id: number, payload: TaskUpdatePayload) => {
      setError(null);
      try {
        const updated = await updateTask(id, payload);
        setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
        void load();
        return updated;
      } catch (err) {
        setError(err as ApiError);
        throw err;
      }
    },
    [load],
  );

  const remove = useCallback(
    async (id: number) => {
      setError(null);
      try {
        await deleteTask(id);
        setTasks((prev) => prev.filter((t) => t.id !== id));
        void load();
      } catch (err) {
        setError(err as ApiError);
        throw err;
      }
    },
    [load],
  );

  const filteredCounts = useMemo(
    () => ({
      status: statusFilter,
      priority: priorityFilter,
    }),
    [priorityFilter, statusFilter],
  );

  return {
    tasks,
    stats,
    loading,
    error,
    statusFilter,
    priorityFilter,
    search,
    sortBy,
    sortDirection,
    page,
    perPage,
    paginationMeta: meta,
    setStatusFilter,
    setPriorityFilter,
    setSearch,
    setSortBy,
    setSortDirection,
    setPage,
    setPerPage,
    create,
    update,
    remove,
    reload: load,
    filteredCounts,
  };
}
