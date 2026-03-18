export function maskCpf(cpf: string): string {
  const digits = cpf.replace(/\D/g, '');
  if (digits.length !== 11) return cpf;
  return `${digits.slice(0, 3)}.***.***.${digits.slice(9, 11)}`;
}

export function formatCpf(cpf: string): string {
  const digits = cpf.replace(/\D/g, '');
  if (digits.length !== 11) return cpf;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export function validateCpf(cpf: string): boolean {
  const digits = cpf.replace(/\D/g, '');
  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(digits[i]) * (10 - i);
  let remainder = (sum * 10) % 11;
  if (remainder === 10) remainder = 0;
  if (remainder !== parseInt(digits[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(digits[i]) * (11 - i);
  remainder = (sum * 10) % 11;
  if (remainder === 10) remainder = 0;
  return remainder === parseInt(digits[10]);
}

export function riskTypeLabel(type: string): string {
  const map: Record<string, string> = {
    ergonomic: 'Ergonômico',
    physical: 'Físico',
    biological: 'Biológico',
    chemical: 'Químico',
  };
  return map[type] || type;
}

export function riskTypeBadgeVariant(type: string): string {
  const map: Record<string, string> = {
    ergonomic: 'bg-primary/10 text-primary',
    physical: 'bg-warning/10 text-warning',
    biological: 'bg-success/10 text-success',
    chemical: 'bg-destructive/10 text-destructive',
  };
  return map[type] || 'bg-muted text-muted-foreground';
}
