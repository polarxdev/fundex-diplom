export interface MarketToken {
  id: number;
  companyName: string;
  symbol: string;
  price: number;
  change24h: number;
  volume24h: number;
  liquidity: number;
  totalSupply: number;
  holders: number;
}

export interface PortfolioToken {
  id: number;
  companyName: string;
  symbol: string;
  balance: number;
  currentPrice: number;
  totalValue: number;
  avgPurchasePrice: number;
  profit: number;
  profitPercentage: number;
}
