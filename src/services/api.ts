import { mockEmployees, mockJobs, mockSectors, mockRisks, mockUsers } from './mockData';
import { Employee, Job, Sector, Risk, User } from '@/types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Auth
  async login(cpf: string, _password: string): Promise<User | null> {
    await delay(800);
    const user = mockUsers.find(u => u.cpf === cpf);
    return user || null;
  },

  // Employees
  async getEmployees(): Promise<Employee[]> {
    await delay(500);
    return [...mockEmployees];
  },
  async getEmployee(id: string): Promise<Employee | undefined> {
    await delay(300);
    return mockEmployees.find(e => e.id === id);
  },
  async createEmployee(data: Omit<Employee, 'id' | 'documents'>): Promise<Employee> {
    await delay(500);
    const emp: Employee = { ...data, id: `emp-${Date.now()}`, documents: [] };
    mockEmployees.push(emp);
    return emp;
  },
  async updateEmployee(id: string, data: Partial<Employee>): Promise<Employee> {
    await delay(500);
    const idx = mockEmployees.findIndex(e => e.id === id);
    if (idx !== -1) Object.assign(mockEmployees[idx], data);
    return mockEmployees[idx];
  },

  // Jobs
  async getJobs(): Promise<Job[]> {
    await delay(400);
    return [...mockJobs];
  },
  async createJob(data: Omit<Job, 'id'>): Promise<Job> {
    await delay(500);
    const job: Job = { ...data, id: `job-${Date.now()}` };
    mockJobs.push(job);
    return job;
  },
  async updateJob(id: string, data: Partial<Job>): Promise<Job> {
    await delay(500);
    const idx = mockJobs.findIndex(j => j.id === id);
    if (idx !== -1) Object.assign(mockJobs[idx], data);
    return mockJobs[idx];
  },
  async deleteJob(id: string): Promise<void> {
    await delay(300);
    const idx = mockJobs.findIndex(j => j.id === id);
    if (idx !== -1) mockJobs.splice(idx, 1);
  },

  // Sectors
  async getSectors(): Promise<Sector[]> {
    await delay(400);
    return [...mockSectors];
  },
  async createSector(data: Omit<Sector, 'id'>): Promise<Sector> {
    await delay(500);
    const sector: Sector = { ...data, id: `sec-${Date.now()}` };
    mockSectors.push(sector);
    return sector;
  },
  async updateSector(id: string, data: Partial<Sector>): Promise<Sector> {
    await delay(500);
    const idx = mockSectors.findIndex(s => s.id === id);
    if (idx !== -1) Object.assign(mockSectors[idx], data);
    return mockSectors[idx];
  },
  async deleteSector(id: string): Promise<void> {
    await delay(300);
    const idx = mockSectors.findIndex(s => s.id === id);
    if (idx !== -1) mockSectors.splice(idx, 1);
  },

  // Risks
  async getRisks(): Promise<Risk[]> {
    await delay(300);
    return [...mockRisks];
  },
};
