import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { TableSkeleton } from '@/components/ui/TableSkeleton';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function SectorsPage() {
  const qc = useQueryClient();
  const { toast } = useToast();
  const { data: sectors, isLoading } = useQuery({ queryKey: ['sectors'], queryFn: api.getSectors });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<{ id: string; name: string; description: string } | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const createMut = useMutation({
    mutationFn: (data: { name: string; description: string }) => api.createSector(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['sectors'] }); toast({ title: 'Setor criado' }); close(); },
  });
  const updateMut = useMutation({
    mutationFn: ({ id, ...data }: { id: string; name: string; description: string }) => api.updateSector(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['sectors'] }); toast({ title: 'Setor atualizado' }); close(); },
  });
  const deleteMut = useMutation({
    mutationFn: api.deleteSector,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['sectors'] }); toast({ title: 'Setor excluído' }); },
  });

  const close = () => { setDialogOpen(false); setEditing(null); setName(''); setDescription(''); };
  const openCreate = () => { setEditing(null); setName(''); setDescription(''); setDialogOpen(true); };
  const openEdit = (s: { id: string; name: string; description: string }) => { setEditing(s); setName(s.name); setDescription(s.description); setDialogOpen(true); };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) updateMut.mutate({ id: editing.id, name, description });
    else createMut.mutate({ name, description });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Setores</h1>
          <p className="text-sm text-muted-foreground">Gerencie os setores da empresa</p>
        </div>
        <Button size="sm" onClick={openCreate}><Plus className="h-4 w-4 mr-1" /> Novo Setor</Button>
      </div>

      <div className="bg-card border border-border rounded-lg">
        {isLoading ? <div className="p-4"><TableSkeleton cols={3} /></div> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead className="hidden md:table-cell">Descrição</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sectors?.map(s => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell className="text-muted-foreground hidden md:table-cell">{s.description}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(s)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => deleteMut.mutate(s.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={v => { if (!v) close(); else setDialogOpen(true); }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>{editing ? 'Editar Setor' : 'Novo Setor'}</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2"><Label>Nome</Label><Input value={name} onChange={e => setName(e.target.value)} required /></div>
            <div className="space-y-2"><Label>Descrição</Label><Textarea value={description} onChange={e => setDescription(e.target.value)} /></div>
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
