export interface ShareOffering {
  id: number;
  title: string;
  totalShares: number;
  soldShares: number;
  pricePerShare: number;
  totalAmount: number;
  raisedAmount: number;
  status: 'active' | 'completed' | 'preparation';
  publishDate: string;
  description: string;
  pricePerShare: number;
}

export type VerificationStatus = 'pending' | 'verifying' | 'approved' | 'rejected';

export interface DetailedOffering extends ShareOffering {
  minInvestment?: number;
  useOfFunds?: string[];
  risks?: string[];
  financialProjections?: Record<string, any>;
}
