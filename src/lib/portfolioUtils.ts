import { Stock, SectorSummary, PortfolioData } from '@/types/portfolio';

// Calculate present value for a stock
export function calculatePresentValue(cmp: number, quantity: number): number {
  return cmp * quantity;
}

// Calculate gain/loss for a stock
export function calculateGainLoss(
  presentValue: number,
  investment: number
): number {
  return presentValue - investment;
}

// Calculate gain/loss percentage
export function calculateGainLossPercentage(
  gainLoss: number,
  investment: number
): number {
  if (investment === 0) return 0;
  return (gainLoss / investment) * 100;
}

// Update stock with live data
export function updateStockWithLiveData(
  stock: Stock,
  cmp?: number,
  peRatio?: number,
  latestEarnings?: string
): Stock {
  const updatedStock = { ...stock };

  if (cmp !== undefined && cmp !== null) {
    updatedStock.cmp = cmp;
    updatedStock.presentValue = calculatePresentValue(cmp, stock.quantity);
    updatedStock.gainLoss = calculateGainLoss(
      updatedStock.presentValue,
      stock.investment
    );
  }

  if (peRatio !== undefined && peRatio !== null) {
    updatedStock.peRatio = peRatio;
  }

  if (latestEarnings !== undefined) {
    updatedStock.latestEarnings = latestEarnings;
  }

  return updatedStock;
}

// Group stocks by sector and calculate summaries
export function groupBySector(stocks: Stock[]): SectorSummary[] {
  const sectorMap = new Map<string, Stock[]>();

  // Group stocks by sector
  stocks.forEach((stock) => {
    const sector = stock.sector;
    if (!sectorMap.has(sector)) {
      sectorMap.set(sector, []);
    }
    sectorMap.get(sector)!.push(stock);
  });

  // Calculate summaries for each sector
  const sectorSummaries: SectorSummary[] = [];

  sectorMap.forEach((stocks, sector) => {
    const totalInvestment = stocks.reduce(
      (sum, stock) => sum + stock.investment,
      0
    );

    const totalPresentValue = stocks.reduce((sum, stock) => {
      return sum + (stock.presentValue || stock.investment);
    }, 0);

    const totalGainLoss = stocks.reduce((sum, stock) => {
      return sum + (stock.gainLoss || 0);
    }, 0);

    sectorSummaries.push({
      sector,
      totalInvestment,
      totalPresentValue,
      totalGainLoss,
      stocks,
    });
  });

  // Sort by total investment (descending)
  return sectorSummaries.sort(
    (a, b) => b.totalInvestment - a.totalInvestment
  );
}

// Calculate total portfolio summary
export function calculatePortfolioSummary(stocks: Stock[]): PortfolioData {
  const totalInvestment = stocks.reduce(
    (sum, stock) => sum + stock.investment,
    0
  );

  const totalPresentValue = stocks.reduce((sum, stock) => {
    return sum + (stock.presentValue || stock.investment);
  }, 0);

  const totalGainLoss = stocks.reduce((sum, stock) => {
    return sum + (stock.gainLoss || 0);
  }, 0);

  return {
    stocks,
    totalInvestment,
    totalPresentValue,
    totalGainLoss,
    lastUpdated: new Date(),
  };
}

// Format currency in INR
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value);
}

// Format percentage
export function formatPercentage(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}

// Format number with commas
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(value);
}
