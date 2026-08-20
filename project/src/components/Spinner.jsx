import { Loader2 } from 'lucide-react';

const Spinner = ({ size = 24, className = '' }) => {
  return <Loader2 size={size} className={`animate-spin text-brand-500 ${className}`} />;
};

export const FullPageSpinner = ({ label = 'Loading…' }) => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50">
    <Spinner size={36} />
    <p className="text-sm text-slate-500">{label}</p>
  </div>
);

export default Spinner;
