// TypeScript interfaces for Portfolio Dashboard

export interface Stock {
  id: string;
  particulars: string; // Stock name
  purchasePrice: number;
  quantity: number;
  investment: number; // purchasePrice × quantity
  portfolioPercentage: number; // Proportional weight in portfolio
  exchange: 'NSE' | 'BSE'; // Stock exchange
  symbol: string; // Stock symbol (e.g., RELIANCE.NS)
  sector: string; // e.g., Financials, Technology, Healthcare

  // Live data (fetched from APIs)
  cmp?: number; // Current Market Price
  presentValue?: number; // CMP × quantity
  gainLoss?: number; // presentValue - investment
  peRatio?: number; // P/E Ratio
  latestEarnings?: string; // Latest earnings data
}

export interface SectorSummary {
  sector: string;
  totalInvestment: number;
  totalPresentValue: number;
  totalGainLoss: number;
  stocks: Stock[];
}

export interface PortfolioData {
  stocks: Stock[];
  totalInvestment: number;
  totalPresentValue: number;
  totalGainLoss: number;
  lastUpdated?: Date;
}

// API Response types
export interface YahooFinanceResponse {
  symbol: string;
  price: number;
  currency: string;
  timestamp: number;
}

export interface GoogleFinanceResponse {
  symbol: string;
  peRatio?: number;
  latestEarnings?: string;
}

export interface StockApiResponse {
  symbol: string;
  cmp?: number;
  peRatio?: number;
  latestEarnings?: string;
  error?: string;
}
