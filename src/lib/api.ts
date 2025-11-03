import axios from 'axios';
import { StockApiResponse } from '@/types/portfolio';

// Fetch Current Market Price for a single stock
export async function fetchStockCMP(symbol: string): Promise<number | null> {
  try {
    const response = await axios.get(`/api/stocks/cmp?symbol=${symbol}`);
    return response.data.cmp || undefined;
  } catch (error) {
    console.error(`Error fetching CMP for ${symbol}:`, error);
    return null;
  }
}

// Fetch P/E Ratio and Latest Earnings for a single stock
export async function fetchStockFinancials(symbol: string): Promise<{
  peRatio: number | null | undefined;
  latestEarnings: string;
}> {
  try {
    const response = await axios.get(`/api/stocks/financials?symbol=${symbol}`);
    return {
      peRatio: response.data.peRatio || undefined,
      latestEarnings: response.data.latestEarnings || 'N/A',
    };
  } catch (error) {
    console.error(`Error fetching financials for ${symbol}:`, error);
    return {
      peRatio: undefined,
      latestEarnings: 'N/A',
    };
  }
}

// Fetch all data (CMP + Financials) for a single stock
export async function fetchStockData(
  symbol: string
): Promise<StockApiResponse> {
  try {
    const [cmpResponse, financialsResponse] = await Promise.all([
      axios.get(`/api/stocks/cmp?symbol=${symbol}`),
      axios.get(`/api/stocks/financials?symbol=${symbol}`),
    ]);

    return {
      symbol,
      cmp: cmpResponse.data.cmp || undefined,
      peRatio: financialsResponse.data.peRatio || undefined,
      latestEarnings: financialsResponse.data.latestEarnings || 'N/A',
    };
  } catch (error: any) {
    console.error(`Error fetching data for ${symbol}:`, error);
    return {
      symbol,
      cmp: undefined,
      peRatio: undefined,
      latestEarnings: 'N/A',
      error: error.message,
    };
  }
}

// Batch fetch data for multiple stocks
export async function fetchMultipleStocks(
  symbols: string[]
): Promise<StockApiResponse[]> {
  try {
    const [cmpResponse, financialsResponse] = await Promise.all([
      axios.post('/api/stocks/cmp', { symbols }),
      axios.post('/api/stocks/financials', { symbols }),
    ]);

    const cmpData = cmpResponse.data.data || [];
    const financialsData = financialsResponse.data.data || [];

    // Merge the data
    return symbols.map((symbol) => {
      const cmpItem = cmpData.find((item: any) => item.symbol === symbol);
      const financialItem = financialsData.find(
        (item: any) => item.symbol === symbol
      );

      return {
        symbol,
        cmp: cmpItem?.cmp || undefined,
        peRatio: financialItem?.peRatio || undefined,
        latestEarnings: financialItem?.latestEarnings || 'N/A',
      };
    });
  } catch (error: any) {
    console.error('Error in batch fetch:', error);
    return symbols.map((symbol) => ({
      symbol,
      cmp: undefined,
      peRatio: undefined,
      latestEarnings: 'N/A',
      error: error.message,
    }));
  }
}
