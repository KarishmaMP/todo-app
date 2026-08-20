import { Search, X, Filter, ArrowUpDown } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: '', label: 'All Status' },
  { value: 'Pending', label: 'Pending' },
  { value: 'In-Progress', label: 'In-Progress' },
  { value: 'Completed', label: 'Completed' },
];

const PRIORITY_OPTIONS = [
  { value: '', label: 'All Priority' },
  { value: 'Low', label: 'Low' },
  { value: 'Medium', label: 'Medium' },
  { value: 'High', label: 'High' },
];

const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Created Date' },
  { value: 'updatedAt', label: 'Updated Date' },
  { value: 'dueDate', label: 'Due Date' },
  { value: 'priority', label: 'Priority' },
  { value: 'title', label: 'Title' },
];

const FilterBar = ({ filters, onChange, onReset }) => {
  const update = (key, value) => onChange({ ...filters, [key]: value, page: 1 });

  const hasActiveFilters = filters.search || filters.status || filters.priority || filters.sortBy !== 'createdAt' || filters.order !== 'desc';

  return (
    <div className="card p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => update('search', e.target.value)}
            placeholder="Search tasks by title or description…"
            className="input-field pl-10"
          />
          {filters.search && (
            <button
              onClick={() => update('search', '')}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex lg:items-center">
          <div className="relative">
            <Filter size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              value={filters.status}
              onChange={(e) => update('status', e.target.value)}
              className="input-field appearance-none py-2 pl-8 pr-8 text-sm"
            >
              {STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <div className="relative">
            <Filter size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              value={filters.priority}
              onChange={(e) => update('priority', e.target.value)}
              className="input-field appearance-none py-2 pl-8 pr-8 text-sm"
            >
              {PRIORITY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <div className="relative">
            <ArrowUpDown size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              value={filters.sortBy}
              onChange={(e) => update('sortBy', e.target.value)}
              className="input-field appearance-none py-2 pl-8 pr-8 text-sm"
            >
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <button
            onClick={() => update('order', filters.order === 'asc' ? 'desc' : 'asc')}
            className="btn-secondary px-3 py-2 text-sm"
            title={filters.order === 'asc' ? 'Ascending' : 'Descending'}
          >
            {filters.order === 'asc' ? '↑ Asc' : '↓ Desc'}
          </button>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-3 flex justify-end">
          <button onClick={onReset} className="text-xs font-medium text-brand-600 hover:text-brand-700">
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
