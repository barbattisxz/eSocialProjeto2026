import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { maskCpf } from '@/lib/cpf';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TableSkeleton } from '@/components/ui/TableSkeleton';
import { Link } from 'react-router-dom';
import { Eye, Pencil, Plus } from 'lucide-react';
import { useState } from 'react';
import { EmployeeFormDialog } from '@/components/forms/EmployeeFormDialog';

export default function EmployeesPage() {
  const { data: employees, isLoading } = useQuery({ queryKey: ['employees'], queryFn: api.getEmployees });
  const { data: jobs } = useQuery({ queryKey: ['jobs'], queryFn: api.getJobs });
  const { data: sectors } = useQuery({ queryKey: ['sectors'], queryFn: api.getSectors });
  const [showCreate, setShowCreate] = useState(false);

  const getJobName = (id: string) => jobs?.find(j => j.id === id)?.name ?? '—';
  const getSectorName = (id: string) => sectors?.find(s => s.id === id)?.name ?? '—';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Funcionários</h1>
          <p className="text-sm text-muted-foreground">Gerencie os funcionários da empresa</p>
        </div>
        <Button size="sm" onClick={() => setShowCreate(true)}>
          <Plus className="h-4 w-4 mr-1" /> Novo Funcionário
        </Button>
      </div>

      <div className="bg-card border border-border rounded-lg">
        {isLoading ? (
          <div className="p-4"><TableSkeleton cols={6} /></div>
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
              {employees?.map(emp => (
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

      <EmployeeFormDialog open={showCreate} onOpenChange={setShowCreate} />
    </div>
  );
}
