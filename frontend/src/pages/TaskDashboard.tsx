import { useEffect, useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { PaginationControls } from '../components/PaginationControls';
import { Spinner } from '../components/Spinner';
import { StatsPanel } from '../components/StatsPanel';
import { TaskFilters } from '../components/TaskFilters';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import { TaskToolbar } from '../components/TaskToolbar';
import { useTasks } from '../hooks/useTasks';
import type { Task, TaskPayload } from '../types/task';

export function TaskDashboard() {
  const {
    tasks,
    stats,
    loading,
    error,
    statusFilter,
    priorityFilter,
    setStatusFilter,
    setPriorityFilter,
    search,
    sortBy,
    sortDirection,
    page,
    perPage,
    paginationMeta,
    setSearch,
    setSortBy,
    setSortDirection,
    setPage,
    setPerPage,
    create,
    update,
    remove,
  } = useTasks();

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearch(searchInput.trim());
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchInput, setSearch]);

  const handleCreate = () => {
    setEditing(null);
    setShowModal(true);
  };

  const handleSubmit = async (payload: TaskPayload) => {
    setSubmitting(true);
    try {
      if (editing) {
        await update(editing.id, payload);
      } else {
        await create(payload);
      }
      setShowModal(false);
      setEditing(null);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (task: Task) => {
    setEditing(task);
    setShowModal(true);
  };

  const handleDelete = (task: Task) => {
    const confirmed = window.confirm(`Delete task "${task.title}"?`);
    if (confirmed) {
      void remove(task.id);
    }
  };

  const handleToggleComplete = (task: Task) => {
    void update(task.id, { status: 'completed' });
  };

  const errorMessage = useMemo(() => {
    if (!error) return null;
    if (error.errors) return 'Please fix the highlighted fields.';
    return error.message;
  }, [error]);

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">Full-Stack Task Manager</p>
          <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
        </div>
        <Button aria-label="Create task" onClick={handleCreate}>
          + New Task
        </Button>
      </header>

      <TaskFilters
        status={statusFilter}
        priority={priorityFilter}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
      />

      <TaskToolbar
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        sortDirection={sortDirection}
        onSortDirectionToggle={() =>
          setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
        }
      />

      {stats && <StatsPanel stats={stats} />}

      {loading ? (
        <Spinner />
      ) : (
        <TaskList
          tasks={tasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleComplete={handleToggleComplete}
        />
      )}

      <PaginationControls
        meta={paginationMeta}
        currentPage={page}
        onPageChange={setPage}
        perPage={perPage}
        onPerPageChange={setPerPage}
      />

      {errorMessage && (
        <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{errorMessage}</div>
      )}

      {showModal && (
        <Modal title={editing ? 'Edit Task' : 'Create Task'} onClose={() => setShowModal(false)}>
          <TaskForm
            initial={editing}
            onSubmit={handleSubmit}
            onCancel={() => setShowModal(false)}
            submitting={submitting}
            error={error}
          />
        </Modal>
      )}
    </div>
  );
}
