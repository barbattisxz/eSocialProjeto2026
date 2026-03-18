import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Users, Building2, Briefcase, CheckCircle } from 'lucide-react';
import { KpiCard } from '@/components/ui/KpiCard';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TableSkeleton } from '@/components/ui/TableSkeleton';
import { Skeleton } from '@/components/ui/skeleton';
import { maskCpf } from '@/lib/cpf';
import { Link } from 'react-router-dom';
import { Eye, Pencil } from 'lucide-react';

export default function AdminDashboard() {
  const { data: employees, isLoading: loadingEmp } = useQuery({ queryKey: ['employees'], queryFn: api.getEmployees });
  const { data: sectors, isLoading: loadingSec } = useQuery({ queryKey: ['sectors'], queryFn: api.getSectors });
  const { data: jobs, isLoading: loadingJobs } = useQuery({ queryKey: ['jobs'], queryFn: api.getJobs });

  const activeCount = employees?.filter(e => e.status === 'active').length ?? 0;

  const getJobName = (id: string) => jobs?.find(j => j.id === id)?.name ?? '—';
  const getSectorName = (id: string) => sectors?.find(s => s.id === id)?.name ?? '—';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Visão geral da sua empresa</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loadingEmp ? <Skeleton className="h-20" /> : <KpiCard title="Funcionários" value={employees?.length ?? 0} icon={Users} />}
        {loadingEmp ? <Skeleton className="h-20" /> : <KpiCard title="Ativos" value={activeCount} icon={CheckCircle} variant="success" />}
        {loadingSec ? <Skeleton className="h-20" /> : <KpiCard title="Setores" value={sectors?.length ?? 0} icon={Building2} />}
        {loadingJobs ? <Skeleton className="h-20" /> : <KpiCard title="Cargos" value={jobs?.length ?? 0} icon={Briefcase} />}
      </div>

      <div className="bg-card border border-border rounded-lg">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">Funcionários</h2>
          <Button size="sm" asChild>
            <Link to="/admin/employees">Ver todos</Link>
          </Button>
        </div>
        {loadingEmp ? (
          <div className="p-4"><TableSkeleton /></div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>CPF</TableHead>
                <TableHead className="hidden md:table-cell">Cargo</TableHead>
                <TableHead className="hidden md:table-cell">Setor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees?.slice(0, 5).map(emp => (
                <TableRow key={emp.id}>
                  <TableCell className="font-medium">{emp.name}</TableCell>
                  <TableCell className="text-muted-foreground font-mono text-xs">{maskCpf(emp.cpf)}</TableCell>
                  <TableCell className="hidden md:table-cell">{getJobName(emp.jobId)}</TableCell>
                  <TableCell className="hidden md:table-cell">{getSectorName(emp.sectorId)}</TableCell>
                  <TableCell>
                    <Badge variant={emp.status === 'active' ? 'default' : 'secondary'} className={emp.status === 'active' ? 'bg-success/10 text-success border-0' : ''}>
                      {emp.status === 'active' ? 'Ativo' : 'Inativo'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                        <Link to={`/admin/employees/${emp.id}`}><Eye className="h-4 w-4" /></Link>
                      </Button>
                      <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                        <Link to={`/admin/employees/${emp.id}/edit`}><Pencil className="h-4 w-4" /></Link>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
