import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

export function EmployeeFormDialog({ open, onOpenChange }: Props) {
  const qc = useQueryClient();
  const { toast } = useToast();
  const { data: jobs } = useQuery({ queryKey: ['jobs'], queryFn: api.getJobs });
  const { data: sectors } = useQuery({ queryKey: ['sectors'], queryFn: api.getSectors });

  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [jobId, setJobId] = useState('');
  const [sectorId, setSectorId] = useState('');

  const createMut = useMutation({
    mutationFn: api.createEmployee,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['employees'] });
      toast({ title: 'Funcionário criado com sucesso' });
      reset();
      onOpenChange(false);
    },
  });

  const reset = () => { setName(''); setCpf(''); setJobId(''); setSectorId(''); };

  const formatInput = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
    if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = cpf.replace(/\D/g, '');
    if (digits.length !== 11) {
      toast({ title: 'CPF inválido', variant: 'destructive' });
      return;
    }
    createMut.mutate({
      name,
      cpf: digits,
      jobId,
      sectorId,
      status: 'active',
      admissionDate: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <Dialog open={open} onOpenChange={v => { if (!v) reset(); onOpenChange(v); }}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader><DialogTitle>Novo Funcionário</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2"><Label>Nome</Label><Input value={name} onChange={e => setName(e.target.value)} required /></div>
          <div className="space-y-2"><Label>CPF</Label><Input placeholder="000.000.000-00" value={cpf} onChange={e => setCpf(formatInput(e.target.value))} required /></div>
          <div className="space-y-2">
            <Label>Cargo</Label>
            <Select value={jobId} onValueChange={setJobId} required>
              <SelectTrigger><SelectValue placeholder="Selecione um cargo" /></SelectTrigger>
              <SelectContent>
                {jobs?.map(j => <SelectItem key={j.id} value={j.id}>{j.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Setor</Label>
            <Select value={sectorId} onValueChange={setSectorId} required>
              <SelectTrigger><SelectValue placeholder="Selecione um setor" /></SelectTrigger>
              <SelectContent>
                {sectors?.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit" disabled={createMut.isPending}>Salvar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
