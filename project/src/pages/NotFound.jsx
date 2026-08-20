import { FileQuestion } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-slate-50 px-4 text-center">
    <div className="animate-slide-up">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
        <FileQuestion size={32} className="text-brand-500" />
      </div>
      <h1 className="text-4xl font-extrabold text-slate-800">404</h1>
      <p className="mt-2 text-slate-500">The page you are looking for doesn&apos;t exist.</p>
      <Link to="/dashboard" className="btn-primary mt-6 inline-flex">Go to Dashboard</Link>
    </div>
  </div>
);

export default NotFound;
