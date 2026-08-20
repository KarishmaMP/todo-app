import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, totalPages, totalTasks, limit, onPageChange }) => {
  if (totalPages <= 1) {
    return (
      <div className="flex items-center justify-between text-sm text-slate-500">
        <span>{totalTasks} {totalTasks === 1 ? 'task' : 'tasks'}</span>
      </div>
    );
  }

  const pages = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p className="text-sm text-slate-500">
        Showing <span className="font-semibold text-slate-700">{Math.min((currentPage - 1) * limit + 1, totalTasks)}</span>
        {' '}–{' '}
        <span className="font-semibold text-slate-700">{Math.min(currentPage * limit, totalTasks)}</span>
        {' '}of <span className="font-semibold text-slate-700">{totalTasks}</span> tasks
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={16} />
        </button>

        {start > 1 && (
          <>
            <button onClick={() => onPageChange(1)} className="h-8 w-8 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100">1</button>
            {start > 2 && <span className="px-1 text-slate-400">…</span>}
          </>
        )}

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`h-8 w-8 rounded-lg text-sm font-semibold transition-colors ${
              p === currentPage
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {p}
          </button>
        ))}

        {end < totalPages && (
          <>
            {end < totalPages - 1 && <span className="px-1 text-slate-400">…</span>}
            <button onClick={() => onPageChange(totalPages)} className="h-8 w-8 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100">{totalPages}</button>
          </>
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
