import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TableSkeleton } from '@/components/ui/TableSkeleton';
import { Plus, Pencil, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { riskTypeLabel, riskTypeBadgeVariant } from '@/lib/cpf';

export default function JobsPage() {
  const qc = useQueryClient();
  const { toast } = useToast();
  const { data: jobs, isLoading } = useQuery({ queryKey: ['jobs'], queryFn: api.getJobs });
  const { data: risks } = useQuery({ queryKey: ['risks'], queryFn: api.getRisks });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<{ id: string; name: string; description: string; riskIds: string[] } | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedRisks, setSelectedRisks] = useState<string[]>([]);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  const createMut = useMutation({
    mutationFn: (data: { name: string; description: string; riskIds: string[] }) => api.createJob(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['jobs'] }); toast({ title: 'Cargo criado' }); close(); },
  });
  const updateMut = useMutation({
    mutationFn: ({ id, ...data }: { id: string; name: string; description: string; riskIds: string[] }) => api.updateJob(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['jobs'] }); toast({ title: 'Cargo atualizado' }); close(); },
  });
  const deleteMut = useMutation({
    mutationFn: api.deleteJob,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['jobs'] }); toast({ title: 'Cargo excluído' }); },
  });

  const close = () => { setDialogOpen(false); setEditing(null); setName(''); setDescription(''); setSelectedRisks([]); };
  const openCreate = () => { setEditing(null); setName(''); setDescription(''); setSelectedRisks([]); setDialogOpen(true); };
  const openEdit = (j: { id: string; name: string; description: string; riskIds: string[] }) => {
    setEditing(j); setName(j.name); setDescription(j.description); setSelectedRisks([...j.riskIds]); setDialogOpen(true);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) updateMut.mutate({ id: editing.id, name, description, riskIds: selectedRisks });
    else createMut.mutate({ name, description, riskIds: selectedRisks });
  };
  const toggleRisk = (riskId: string) => {
    setSelectedRisks(prev => prev.includes(riskId) ? prev.filter(r => r !== riskId) : [...prev, riskId]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Cargos</h1>
          <p className="text-sm text-muted-foreground">Gerencie os cargos e riscos ocupacionais</p>
        </div>
        <Button size="sm" onClick={openCreate}><Plus className="h-4 w-4 mr-1" /> Novo Cargo</Button>
      </div>

      <div className="bg-card border border-border rounded-lg">
        {isLoading ? <div className="p-4"><TableSkeleton cols={4} /></div> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8"></TableHead>
                <TableHead>Nome</TableHead>
                <TableHead className="hidden md:table-cell">Descrição</TableHead>
                <TableHead>Riscos</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs?.map(j => (
                <>
                  <TableRow key={j.id}>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setExpandedJob(expandedJob === j.id ? null : j.id)}>
                        {expandedJob === j.id ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      </Button>
                    </TableCell>
                    <TableCell className="font-medium">{j.name}</TableCell>
                    <TableCell className="text-muted-foreground hidden md:table-cell">{j.description}</TableCell>
                    <TableCell><Badge variant="secondary">{j.riskIds.length} riscos</Badge></TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(j)}><Pencil className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => deleteMut.mutate(j.id)}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                  {expandedJob === j.id && (
                    <TableRow key={`${j.id}-risks`}>
                      <TableCell colSpan={5} className="bg-accent/30 p-4">
                        <div className="flex flex-wrap gap-2">
                          {risks?.filter(r => j.riskIds.includes(r.id)).map(r => (
                            <Badge key={r.id} variant="secondary" className={riskTypeBadgeVariant(r.type)}>
                              {riskTypeLabel(r.type)}: {r.name}
                            </Badge>
                          ))}
                          {j.riskIds.length === 0 && <span className="text-sm text-muted-foreground">Nenhum risco associado.</span>}
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={v => { if (!v) close(); else setDialogOpen(true); }}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader><DialogTitle>{editing ? 'Editar Cargo' : 'Novo Cargo'}</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2"><Label>Nome</Label><Input value={name} onChange={e => setName(e.target.value)} required /></div>
            <div className="space-y-2"><Label>Descrição</Label><Textarea value={description} onChange={e => setDescription(e.target.value)} /></div>
            <div className="space-y-2">
              <Label>Riscos Ocupacionais</Label>
              <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto p-2 border border-border rounded-md">
                {risks?.map(r => (
                  <label key={r.id} className="flex items-center gap-2 text-sm cursor-pointer hover:bg-accent/50 p-1.5 rounded">
                    <Checkbox checked={selectedRisks.includes(r.id)} onCheckedChange={() => toggleRisk(r.id)} />
                    <span className={riskTypeBadgeVariant(r.type) + ' px-1.5 py-0.5 rounded text-xs'}>{riskTypeLabel(r.type)}</span>
                    <span>{r.name}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" type="button" onClick={close}>Cancelar</Button>
              <Button type="submit">Salvar</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
