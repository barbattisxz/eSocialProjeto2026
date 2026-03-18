import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Topbar } from './Topbar';

export function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'admin') return <Navigate to="/admin" replace />;

  return (
    <div className="min-h-screen bg-background">
      <Topbar />
      <main className="max-w-4xl mx-auto p-6 animate-fade-in">
        {children}
      </main>
    </div>
  );
}
