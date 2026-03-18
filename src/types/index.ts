export type UserRole = 'admin' | 'employee';

export interface User {
  id: string;
  cpf: string;
  name: string;
  role: UserRole;
  employeeId?: string;
}

export interface Employee {
  id: string;
  name: string;
  cpf: string;
  jobId: string;
  sectorId: string;
  status: 'active' | 'inactive';
  admissionDate: string;
  documents: Document[];
}

export interface Document {
  id: string;
  name: string;
  type: string;
  uploadedAt: string;
}

export interface Job {
  id: string;
  name: string;
  description: string;
  riskIds: string[];
}

export interface Sector {
  id: string;
  name: string;
  description: string;
}

export type RiskType = 'ergonomic' | 'physical' | 'biological' | 'chemical';

export interface Risk {
  id: string;
  name: string;
  type: RiskType;
  description: string;
}
