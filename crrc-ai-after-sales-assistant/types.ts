export enum Page {
  DASHBOARD = 'dashboard',
  DIAGNOSIS = 'diagnosis',
  FINANCE = 'finance',
  SOLUTIONS = 'solutions',
  SETTINGS = 'settings'
}

export interface DiagnosisResult {
  faultType: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  confidence: number;
  rootCause: string;
  solutionSteps: string[];
  requiredParts: Array<{ name: string; cost: number; id: string }>;
  estimatedCost: number;
  estimatedTime: string;
  isExpertNeeded: boolean;
}

export interface FinancialProduct {
  id: string;
  name: string;
  type: 'Supply Chain' | 'Loan' | 'Insurance';
  rate: string;
  limit: string;
  description: string;
}

export interface HistoryRecord {
  id: string;
  date: string;
  device: string;
  issue: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  cost: number;
}
