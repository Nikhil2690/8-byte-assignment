'use client';

import { Stock } from '@/types/portfolio';
import { formatCurrency, formatPercentage, calculateGainLossPercentage } from '@/lib/portfolioUtils';

interface PortfolioTableProps {
  stocks: Stock[];
}

export default function PortfolioTable({ stocks }: PortfolioTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Particulars
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Purchase Price
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Qty
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Investment
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Portfolio %
            </th>
            <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Exchange
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
              CMP
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Present Value
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Gain/Loss
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
              P/E Ratio
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Latest Earnings
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {stocks.map((stock) => {
            const gainLossPercentage = stock.gainLoss && stock.investment
              ? calculateGainLossPercentage(stock.gainLoss, stock.investment)
              : 0;

            const isGain = (stock.gainLoss || 0) >= 0;

            return (
              <tr key={stock.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{stock.particulars}</div>
                  <div className="text-xs text-gray-500">{stock.sector}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-right text-sm text-gray-900">
                  {formatCurrency(stock.purchasePrice)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-right text-sm text-gray-900">
                  {stock.quantity}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium text-gray-900">
                  {formatCurrency(stock.investment)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-right text-sm text-gray-600">
                  {stock.portfolioPercentage.toFixed(2)}%
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-center">
                  <span className="inline-flex text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                    {stock.exchange}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-right text-sm text-gray-900">
                  {stock.cmp ? (
                    <span className="font-medium">{formatCurrency(stock.cmp)}</span>
                  ) : (
                    <span className="text-gray-400">Loading...</span>
                  )}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium text-gray-900">
                  {stock.presentValue ? (
                    formatCurrency(stock.presentValue)
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-bold">
                  {stock.gainLoss !== undefined ? (
                    <div className={isGain ? 'text-green-600' : 'text-red-600'}>
                      <div>{formatCurrency(stock.gainLoss)}</div>
                      <div className="text-xs">
                        {formatPercentage(gainLossPercentage)}
                      </div>
                    </div>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-right text-sm text-gray-900">
                  {stock.peRatio ? stock.peRatio.toFixed(2) : '-'}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {stock.latestEarnings || 'N/A'}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
