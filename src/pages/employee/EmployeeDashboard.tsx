import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { useAuth } from '@/hooks/useAuth';
import { maskCpf, riskTypeLabel, riskTypeBadgeVariant } from '@/lib/cpf';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { FileText, Download } from 'lucide-react';
import { EmployeeLayout } from '@/components/layout/EmployeeLayout';
import { useToast } from '@/hooks/use-toast';

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { data: employee, isLoading } = useQuery({
    queryKey: ['employee', user?.employeeId],
    queryFn: () => api.getEmployee(user!.employeeId!),
    enabled: !!user?.employeeId,
  });
  const { data: jobs } = useQuery({ queryKey: ['jobs'], queryFn: api.getJobs });
  const { data: sectors } = useQuery({ queryKey: ['sectors'], queryFn: api.getSectors });
  const { data: risks } = useQuery({ queryKey: ['risks'], queryFn: api.getRisks });

  if (isLoading) return <EmployeeLayout><div className="space-y-4"><Skeleton className="h-8 w-48" /><Skeleton className="h-64" /></div></EmployeeLayout>;
  if (!employee) return <EmployeeLayout><p className="text-muted-foreground">Dados não encontrados.</p></EmployeeLayout>;

  const job = jobs?.find(j => j.id === employee.jobId);
  const sector = sectors?.find(s => s.id === employee.sectorId);
  const employeeRisks = risks?.filter(r => job?.riskIds.includes(r.id)) ?? [];

  return (
    <EmployeeLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Meus Dados</h1>
          <p className="text-sm text-muted-foreground">Visualize suas informações trabalhistas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-lg p-5 space-y-4">
            <h2 className="text-sm font-semibold text-foreground">Dados Pessoais</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-muted-foreground">Nome</span><p className="font-medium">{employee.name}</p></div>
              <div><span className="text-muted-foreground">CPF</span><p className="font-mono">{maskCpf(employee.cpf)}</p></div>
              <div><span className="text-muted-foreground">Status</span><p>
                <Badge className="bg-success/10 text-success border-0">{employee.status === 'active' ? 'Ativo' : 'Inativo'}</Badge>
              </p></div>
              <div><span className="text-muted-foreground">Admissão</span><p className="font-medium">{new Date(employee.admissionDate).toLocaleDateString('pt-BR')}</p></div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-5 space-y-4">
            <h2 className="text-sm font-semibold text-foreground">Cargo e Setor</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-muted-foreground">Cargo</span><p className="font-medium">{job?.name ?? '—'}</p></div>
              <div><span className="text-muted-foreground">Setor</span><p className="font-medium">{sector?.name ?? '—'}</p></div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-5 space-y-4">
            <h2 className="text-sm font-semibold text-foreground">Riscos Ocupacionais</h2>
            {employeeRisks.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nenhum risco associado ao seu cargo.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {employeeRisks.map(risk => (
                  <Badge key={risk.id} variant="secondary" className={riskTypeBadgeVariant(risk.type)}>
                    {riskTypeLabel(risk.type)}: {risk.name}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="bg-card border border-border rounded-lg p-5 space-y-4">
            <h2 className="text-sm font-semibold text-foreground">Documentos</h2>
            {employee.documents.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nenhum documento disponível.</p>
            ) : (
              <div className="space-y-2">
                {employee.documents.map(doc => (
                  <div key={doc.id} className="flex items-center justify-between p-2 rounded-md bg-accent/50">
                    <div className="flex items-center gap-2 text-sm">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span>{doc.name}</span>
                    </div>
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => toast({ title: 'Download simulado', description: `${doc.name}` })}>
                      <Download className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </EmployeeLayout>
  );
}
