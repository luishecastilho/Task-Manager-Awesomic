import { apiClient } from './client';
import type {
  Task,
  TaskPayload,
  TaskStats,
  TaskSortBy,
  TaskUpdatePayload,
  PaginationMeta,
  TaskStatus,
  TaskPriority,
} from '../types/task';

export interface TaskListFilters {
  status?: TaskStatus;
  priority?: TaskPriority;
  search?: string;
  sort_by?: TaskSortBy;
  sort_direction?: 'asc' | 'desc';
  page?: number;
  per_page?: number;
}

export interface TaskListResponse {
  data: Task[];
  meta: PaginationMeta;
}

export const getTasks = async (filters: TaskListFilters = {}): Promise<TaskListResponse> => {
  const params = new URLSearchParams();

  if (filters.status) params.append('status', filters.status);
  if (filters.priority) params.append('priority', filters.priority);
  if (filters.search) params.append('search', filters.search);
  if (filters.sort_by) params.append('sort_by', filters.sort_by);
  if (filters.sort_direction) params.append('sort_direction', filters.sort_direction);
  if (filters.page) params.append('page', String(filters.page));
  if (filters.per_page) params.append('per_page', String(filters.per_page));

  const query = params.toString();
  const path = `/tasks${query ? `?${query}` : ''}`;

  return apiClient.request<TaskListResponse>(path, { unwrap: false });
};

export const getTask = (id: number) =>
  apiClient.request<Task>(`/tasks/${id}`);

export const createTask = (payload: TaskPayload) =>
  apiClient.request<Task>(`/tasks`, { method: 'POST', body: payload });

export const updateTask = (id: number, payload: TaskUpdatePayload) =>
  apiClient.request<Task>(`/tasks/${id}`, { method: 'PUT', body: payload });

export const deleteTask = (id: number) =>
  apiClient.request<{}>(`/tasks/${id}`, { method: 'DELETE' });

export const getStats = () => apiClient.request<TaskStats>('/tasks/stats');
