import { useCallback, useEffect, useState } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { taskService } from '../services/taskService';
import { useToast } from '../hooks/useToast';
import { extractError } from '../utils/error';
import StatCard from '../components/StatCard';
import FilterBar from '../components/FilterBar';
import TaskList from '../components/TaskList';
import Pagination from '../components/Pagination';
import TaskForm from '../components/TaskForm';
import ConfirmDialog from '../components/ConfirmDialog';

const DEFAULT_FILTERS = {
  search: '',
  status: '',
  priority: '',
  sortBy: 'createdAt',
  order: 'desc',
  page: 1,
  limit: 9,
};

const Dashboard = () => {
  const toast = useToast();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [data, setData] = useState({ tasks: [], currentPage: 1, totalPages: 1, totalTasks: 0, limit: 9 });
  const [stats, setStats] = useState({ total: 0, Pending: 0, 'In-Progress': 0, Completed: 0 });
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const [deleteTask, setDeleteTask] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await taskService.getTasks(filters);
      setData(res.data.data);
    } catch (err) {
      setError(extractError(err, 'Failed to load tasks'));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const res = await taskService.getStats();
      setStats(res.data.data);
    } catch {
      // silent — stats are non-critical
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const refreshAfterMutation = () => {
    fetchTasks();
    fetchStats();
  };

  const openCreate = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleSubmit = async (formData) => {
    setFormLoading(true);
    try {
      if (editingTask) {
        await taskService.updateTask(editingTask._id, formData);
        toast.success('Task updated successfully');
      } else {
        await taskService.createTask(formData);
        toast.success('Task created successfully');
      }
      setFormOpen(false);
      setEditingTask(null);
      refreshAfterMutation();
    } catch (err) {
      toast.error(extractError(err, 'Failed to save task'));
    } finally {
      setFormLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTask) return;
    setDeleteLoading(true);
    try {
      await taskService.deleteTask(deleteTask._id);
      toast.success('Task deleted successfully');
      setDeleteTask(null);
      refreshAfterMutation();
    } catch (err) {
      toast.error(extractError(err, 'Failed to delete task'));
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleStatusChange = async (task, newStatus) => {
    if (newStatus === task.status) return;
    try {
      await taskService.updateTask(task._id, { status: newStatus });
      toast.success(`Status changed to ${newStatus}`);
      refreshAfterMutation();
    } catch (err) {
      toast.error(extractError(err, 'Failed to update status'));
    }
  };

  const handlePageChange = (page) => {
    setFilters((prev) => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => setFilters(DEFAULT_FILTERS);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-800">My Tasks</h1>
            <p className="mt-1 text-sm text-slate-500">Manage and track your work in one place</p>
          </div>
          <button onClick={openCreate} className="btn-primary self-start sm:self-auto">
            <Plus size={18} /> New Task
          </button>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <StatCard type="total" value={stats.total} loading={statsLoading} />
          <StatCard type="Pending" value={stats.Pending} loading={statsLoading} />
          <StatCard type="In-Progress" value={stats['In-Progress']} loading={statsLoading} />
          <StatCard type="Completed" value={stats.Completed} loading={statsLoading} />
        </div>

        {/* Filter Bar */}
        <div className="mt-6">
          <FilterBar filters={filters} onChange={setFilters} onReset={handleReset} />
        </div>

        {/* Error banner */}
        {error && (
          <div className="mt-4 flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 animate-slide-down">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Task List */}
        <div className="mt-6">
          <TaskList
            tasks={data.tasks}
            loading={loading}
            onEdit={openEdit}
            onDelete={setDeleteTask}
            onStatusChange={handleStatusChange}
          />
        </div>

        {/* Pagination */}
        <div className="mt-6 border-t border-slate-200 pt-4">
          <Pagination
            currentPage={data.currentPage}
            totalPages={data.totalPages}
            totalTasks={data.totalTasks}
            limit={data.limit}
            onPageChange={handlePageChange}
          />
        </div>
      </div>

      <TaskForm
        open={formOpen}
        initial={editingTask}
        isEdit={!!editingTask}
        loading={formLoading}
        onSubmit={handleSubmit}
        onClose={() => { setFormOpen(false); setEditingTask(null); }}
      />

      <ConfirmDialog
        open={!!deleteTask}
        title="Delete Task"
        message={`Are you sure you want to delete "${deleteTask?.title}"? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTask(null)}
        loading={deleteLoading}
      />
    </div>
  );
};

export default Dashboard;
