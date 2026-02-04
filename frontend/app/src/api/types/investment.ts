/**
 * Типы для инвестиций и размещений акций
 */

export interface ShareOffering {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  description: string;
  totalShares: number;
  availableShares: number;
  pricePerShare: number;
  minInvestment: number;
  maxInvestment?: number;
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  startDate: string;
  endDate?: string;
  createdAt: string;
  updatedAt: string;
  documentUrl?: string;
}

export interface CreateOfferingRequest {
  title: string;
  description: string;
  totalShares: number;
  pricePerShare: number;
  minInvestment: number;
  maxInvestment?: number;
  endDate?: string;
  document?: File;
}

export interface InvestmentRequest {
  offeringId: string;
  amount: number;
  sharesCount: number;
}

export interface Investment {
  id: string;
  investorId: string;
  offeringId: string;
  companyId: string;
  companyName: string;
  sharesCount: number;
  amount: number;
  pricePerShare: number;
  status: 'pending' | 'confirmed' | 'failed';
  transactionHash?: string;
  createdAt: string;
}

export interface InvestorPortfolio {
  totalInvestments: number;
  totalShares: number;
  activeInvestments: number;
  companies: {
    companyId: string;
    companyName: string;
    sharesCount: number;
    totalInvested: number;
    currentValue?: number;
  }[];
}
