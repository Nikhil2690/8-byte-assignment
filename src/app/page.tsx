'use client';

import { useState, useEffect } from 'react';
import { Stock } from '@/types/portfolio';
import { initialPortfolioData } from '@/data/portfolioData';
import { fetchMultipleStocks } from '@/lib/api';
import {
  updateStockWithLiveData,
  groupBySector,
  calculatePortfolioSummary
} from '@/lib/portfolioUtils';
import SummaryCards from '@/components/SummaryCards';
import SectorGroup from '@/components/SectorGroup';

export default function Home() {
  const [stocks, setStocks] = useState<Stock[]>(initialPortfolioData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | undefined>(undefined);

  const fetchStockData = async () => {
    try {
      setError(null);
      const symbols = initialPortfolioData.map(stock => stock.symbol);
      const apiData = await fetchMultipleStocks(symbols);

      const updatedStocks = initialPortfolioData.map(stock => {
        const liveData = apiData.find(d => d.symbol === stock.symbol);
        if (liveData) {
          return updateStockWithLiveData(
            stock,
            liveData.cmp,
            liveData.peRatio,
            liveData.latestEarnings
          );
        }
        return stock;
      });

      setStocks(updatedStocks);
      setLastUpdated(new Date());
      setLoading(false);
    } catch (err) {
      console.error('Error fetching stock data:', err);
      setError('Failed to fetch stock data. Retrying...');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockData();

    const interval = setInterval(() => {
      fetchStockData();
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const portfolioSummary = calculatePortfolioSummary(stocks);
  const sectorSummaries = groupBySector(stocks);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Portfolio Dashboard
              </h1>
              <p className="text-gray-600">
                Real-time stock portfolio tracking with live market data
              </p>
            </div>

            {loading && !lastUpdated && (
              <div className="flex items-center space-x-2 text-blue-600">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span className="text-sm font-medium">Loading...</span>
              </div>
            )}
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-red-800">{error}</span>
              </div>
            </div>
          )}
        </div>

        <SummaryCards
          totalInvestment={portfolioSummary.totalInvestment}
          totalPresentValue={portfolioSummary.totalPresentValue}
          totalGainLoss={portfolioSummary.totalGainLoss}
          lastUpdated={lastUpdated}
        />

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Holdings by Sector</h2>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Auto-refresh every 15 seconds</span>
          </div>
        </div>

        <SectorGroup sectorSummaries={sectorSummaries} />

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start space-x-3">
            <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Data Source Information</p>
              <p className="text-blue-700">
                Stock prices and financial data are fetched from Yahoo Finance using unofficial APIs.
                Data accuracy may vary and should be verified for critical investment decisions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
