import { User, Employee, Job, Sector, Risk } from '@/types';

export const mockUsers: User[] = [
  { id: '1', cpf: '12345678901', name: 'Carlos Admin', role: 'admin' },
  { id: '2', cpf: '98765432100', name: 'Maria Silva', role: 'employee', employeeId: 'emp-1' },
  { id: '3', cpf: '11122233344', name: 'João Santos', role: 'employee', employeeId: 'emp-2' },
];

export const mockRisks: Risk[] = [
  { id: 'risk-1', name: 'Postura inadequada', type: 'ergonomic', description: 'Risco de lesão por postura inadequada no trabalho' },
  { id: 'risk-2', name: 'Ruído excessivo', type: 'physical', description: 'Exposição a níveis de ruído acima do permitido' },
  { id: 'risk-3', name: 'Agentes biológicos', type: 'biological', description: 'Exposição a vírus, bactérias e fungos' },
  { id: 'risk-4', name: 'Produtos químicos', type: 'chemical', description: 'Manuseio de substâncias químicas perigosas' },
  { id: 'risk-5', name: 'Vibração', type: 'physical', description: 'Exposição a vibração de máquinas e equipamentos' },
  { id: 'risk-6', name: 'Esforço repetitivo', type: 'ergonomic', description: 'Movimentos repetitivos que podem causar LER/DORT' },
];

export const mockSectors: Sector[] = [
  { id: 'sec-1', name: 'Administrativo', description: 'Setor administrativo e financeiro' },
  { id: 'sec-2', name: 'Operacional', description: 'Setor de operações e produção' },
  { id: 'sec-3', name: 'TI', description: 'Tecnologia da Informação' },
  { id: 'sec-4', name: 'RH', description: 'Recursos Humanos' },
  { id: 'sec-5', name: 'Comercial', description: 'Vendas e relacionamento' },
];

export const mockJobs: Job[] = [
  { id: 'job-1', name: 'Analista Administrativo', description: 'Análise e controle de processos administrativos', riskIds: ['risk-1', 'risk-6'] },
  { id: 'job-2', name: 'Operador de Máquinas', description: 'Operação de equipamentos industriais', riskIds: ['risk-2', 'risk-5', 'risk-4'] },
  { id: 'job-3', name: 'Desenvolvedor', description: 'Desenvolvimento de software', riskIds: ['risk-1', 'risk-6'] },
  { id: 'job-4', name: 'Analista de RH', description: 'Gestão de pessoas e processos', riskIds: ['risk-1'] },
  { id: 'job-5', name: 'Técnico de Laboratório', description: 'Análises laboratoriais', riskIds: ['risk-3', 'risk-4'] },
];

export const mockEmployees: Employee[] = [
  {
    id: 'emp-1', name: 'Maria Silva', cpf: '98765432100', jobId: 'job-1', sectorId: 'sec-1',
    status: 'active', admissionDate: '2022-03-15',
    documents: [
      { id: 'doc-1', name: 'RG.pdf', type: 'identity', uploadedAt: '2022-03-15' },
      { id: 'doc-2', name: 'ASO_2024.pdf', type: 'medical', uploadedAt: '2024-01-10' },
    ],
  },
  {
    id: 'emp-2', name: 'João Santos', cpf: '11122233344', jobId: 'job-2', sectorId: 'sec-2',
    status: 'active', admissionDate: '2021-08-01',
    documents: [
      { id: 'doc-3', name: 'RG.pdf', type: 'identity', uploadedAt: '2021-08-01' },
    ],
  },
  {
    id: 'emp-3', name: 'Ana Costa', cpf: '55566677788', jobId: 'job-3', sectorId: 'sec-3',
    status: 'active', admissionDate: '2023-01-10',
    documents: [],
  },
  {
    id: 'emp-4', name: 'Pedro Lima', cpf: '99988877766', jobId: 'job-4', sectorId: 'sec-4',
    status: 'inactive', admissionDate: '2020-06-20',
    documents: [
      { id: 'doc-4', name: 'Contrato.pdf', type: 'contract', uploadedAt: '2020-06-20' },
    ],
  },
  {
    id: 'emp-5', name: 'Fernanda Oliveira', cpf: '44455566677', jobId: 'job-5', sectorId: 'sec-2',
    status: 'active', admissionDate: '2023-07-01',
    documents: [
      { id: 'doc-5', name: 'ASO_2024.pdf', type: 'medical', uploadedAt: '2024-02-15' },
      { id: 'doc-6', name: 'Certificado_NR35.pdf', type: 'training', uploadedAt: '2023-08-10' },
    ],
  },
];
