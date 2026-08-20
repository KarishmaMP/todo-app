import { ClipboardList, Clock, Loader, CheckCircle2 } from 'lucide-react';

const CONFIG = {
  total: { label: 'Total Tasks', icon: ClipboardList, color: 'brand', bg: 'bg-brand-50', iconBg: 'bg-brand-100', iconColor: 'text-brand-600' },
  Pending: { label: 'Pending', icon: Clock, color: 'amber', bg: 'bg-amber-50', iconBg: 'bg-amber-100', iconColor: 'text-amber-600' },
  'In-Progress': { label: 'In Progress', icon: Loader, color: 'blue', bg: 'bg-blue-50', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
  Completed: { label: 'Completed', icon: CheckCircle2, color: 'emerald', bg: 'bg-emerald-50', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600' },
};

const StatCard = ({ type, value, loading }) => {
  const cfg = CONFIG[type];
  const Icon = cfg.icon;
  return (
    <div className={`card p-5 transition-all hover:shadow-md ${cfg.bg} border-0`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{cfg.label}</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-800">
            {loading ? <span className="inline-block h-7 w-10 animate-pulse rounded bg-slate-200" /> : value}
          </p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${cfg.iconBg}`}>
          <Icon size={22} className={cfg.iconColor} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
