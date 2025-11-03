'use client';

import { useState } from 'react';
import { SectorSummary } from '@/types/portfolio';
import { formatCurrency, formatPercentage, calculateGainLossPercentage } from '@/lib/portfolioUtils';
import PortfolioTable from './PortfolioTable';
import StockCard from './StockCard';

interface SectorGroupProps {
  sectorSummaries: SectorSummary[];
}

export default function SectorGroup({ sectorSummaries }: SectorGroupProps) {
  const [expandedSectors, setExpandedSectors] = useState<Set<string>>(
    new Set(sectorSummaries.map(s => s.sector))
  );

  const toggleSector = (sector: string) => {
    const newExpanded = new Set(expandedSectors);
    if (newExpanded.has(sector)) {
      newExpanded.delete(sector);
    } else {
      newExpanded.add(sector);
    }
    setExpandedSectors(newExpanded);
  };

  return (
    <div className="space-y-4">
      {sectorSummaries.map((summary) => {
        const isExpanded = expandedSectors.has(summary.sector);
        const isGain = summary.totalGainLoss >= 0;
        const gainLossPercentage = calculateGainLossPercentage(
          summary.totalGainLoss,
          summary.totalInvestment
        );

        return (
          <div key={summary.sector} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleSector(summary.sector)}
              className="w-full px-4 md:px-6 py-4 bg-gradient-to-r from-gray-50 to-white hover:from-gray-100 hover:to-gray-50 transition-all duration-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-3"
            >
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                      isExpanded ? 'rotate-90' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <h3 className="text-lg font-bold text-gray-900">{summary.sector}</h3>
                </div>
                <span className="text-sm text-gray-500">
                  {summary.stocks.length} {summary.stocks.length === 1 ? 'stock' : 'stocks'}
                </span>
              </div>

              <div className="flex items-center space-x-4 md:space-x-8 w-full md:w-auto">
                <div className="text-right">
                  <div className="text-xs text-gray-500 uppercase tracking-wide">Investment</div>
                  <div className="text-sm font-semibold text-gray-900">
                    {formatCurrency(summary.totalInvestment)}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-gray-500 uppercase tracking-wide">Present Value</div>
                  <div className="text-sm font-semibold text-gray-900">
                    {formatCurrency(summary.totalPresentValue)}
                  </div>
                </div>

                <div className="text-right min-w-[140px]">
                  <div className="text-xs text-gray-500 uppercase tracking-wide">Gain/Loss</div>
                  <div className={`text-sm font-bold ${isGain ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(summary.totalGainLoss)}
                    <span className="text-xs ml-1">
                      ({formatPercentage(gainLossPercentage)})
                    </span>
                  </div>
                </div>
              </div>
            </button>

            {isExpanded && (
              <div className="p-6 bg-white border-t border-gray-200">
                <div className="hidden lg:block">
                  <PortfolioTable stocks={summary.stocks} />
                </div>
                <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
                  {summary.stocks.map(stock => (
                    <StockCard key={stock.id} stock={stock} />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
