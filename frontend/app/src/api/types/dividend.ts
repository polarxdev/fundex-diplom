/**
 * Типы для дивидендов
 */

export interface DividendReport {
  id: string;
  companyId: string;
  month: string;
  year: number;
  revenue: number;
  expenses: number;
  profit: number;
  reportFileUrl?: string;
  status: 'pending' | 'processing' | 'distributed' | 'failed';
  createdAt: string;
}

export interface CreateDividendReportRequest {
  month: string;
  year: number;
  revenue: number;
  expenses: number;
  profit: number;
  reportFile?: File;
}

export interface DividendDistribution {
  id: string;
  reportId: string;
  companyId: string;
  totalProfit: number;
  distributedAmount: number;
  investorsCount: number;
  status: 'pending' | 'distributed' | 'failed';
  distributionDate?: string;
  transactionHash?: string;
  createdAt: string;
}

export interface InvestorDividend {
  id: string;
  investorId: string;
  companyId: string;
  companyName: string;
  reportId: string;
  sharesCount: number;
  dividendAmount: number;
  status: 'pending' | 'paid' | 'failed';
  transactionHash?: string;
  paidAt?: string;
  createdAt: string;
}

export interface DividendHistory {
  report: DividendReport;
  distribution?: DividendDistribution;
  investorDividends?: InvestorDividend[];
}
