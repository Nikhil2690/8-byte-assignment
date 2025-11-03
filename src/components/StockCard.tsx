'use client';

import { Stock } from '@/types/portfolio';
import { formatCurrency, formatPercentage, calculateGainLossPercentage } from '@/lib/portfolioUtils';

interface StockCardProps {
  stock: Stock;
}

export default function StockCard({ stock }: StockCardProps) {
  const gainLossPercentage = stock.gainLoss && stock.investment
    ? calculateGainLossPercentage(stock.gainLoss, stock.investment)
    : 0;

  const isGain = (stock.gainLoss || 0) >= 0;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{stock.particulars}</h3>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xs text-gray-500">{stock.sector}</span>
            <span className="inline-flex text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
              {stock.exchange}
            </span>
          </div>
        </div>
        <div className="text-right">
          {stock.cmp ? (
            <div className="text-lg font-bold text-gray-900">{formatCurrency(stock.cmp)}</div>
          ) : (
            <div className="text-sm text-gray-400">Loading...</div>
          )}
          <div className="text-xs text-gray-500">CMP</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3 py-3 border-t border-b border-gray-100">
        <div>
          <div className="text-xs text-gray-500 mb-1">Purchase Price</div>
          <div className="text-sm font-semibold text-gray-900">{formatCurrency(stock.purchasePrice)}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500 mb-1">Quantity</div>
          <div className="text-sm font-semibold text-gray-900">{stock.quantity}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500 mb-1">Investment</div>
          <div className="text-sm font-semibold text-gray-900">{formatCurrency(stock.investment)}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500 mb-1">Present Value</div>
          <div className="text-sm font-semibold text-gray-900">
            {stock.presentValue ? formatCurrency(stock.presentValue) : '-'}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-gray-500 mb-1">Gain/Loss</div>
          {stock.gainLoss !== undefined ? (
            <div className={`font-bold ${isGain ? 'text-green-600' : 'text-red-600'}`}>
              <div className="text-base">{formatCurrency(stock.gainLoss)}</div>
              <div className="text-xs">{formatPercentage(gainLossPercentage)}</div>
            </div>
          ) : (
            <div className="text-sm text-gray-400">-</div>
          )}
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500 mb-1">P/E Ratio</div>
          <div className="text-sm font-semibold text-gray-900">
            {stock.peRatio ? stock.peRatio.toFixed(2) : '-'}
          </div>
        </div>
      </div>

      {stock.latestEarnings && stock.latestEarnings !== 'N/A' && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="text-xs text-gray-500 mb-1">Latest Earnings</div>
          <div className="text-xs text-gray-700">{stock.latestEarnings}</div>
        </div>
      )}
    </div>
  );
}
