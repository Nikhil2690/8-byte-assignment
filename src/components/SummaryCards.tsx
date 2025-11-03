'use client';

import { formatCurrency, formatPercentage, calculateGainLossPercentage } from '@/lib/portfolioUtils';

interface SummaryCardsProps {
  totalInvestment: number;
  totalPresentValue: number;
  totalGainLoss: number;
  lastUpdated?: Date;
}

export default function SummaryCards({
  totalInvestment,
  totalPresentValue,
  totalGainLoss,
  lastUpdated,
}: SummaryCardsProps) {
  const isGain = totalGainLoss >= 0;
  const gainLossPercentage = calculateGainLossPercentage(totalGainLoss, totalInvestment);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Total Investment
          </h3>
          <div className="p-2 bg-blue-50 rounded-lg">
            <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <p className="text-3xl font-bold text-gray-900">{formatCurrency(totalInvestment)}</p>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Present Value
          </h3>
          <div className="p-2 bg-purple-50 rounded-lg">
            <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
        </div>
        <p className="text-3xl font-bold text-gray-900">{formatCurrency(totalPresentValue)}</p>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Total Gain/Loss
          </h3>
          <div className={`p-2 rounded-lg ${isGain ? 'bg-green-50' : 'bg-red-50'}`}>
            <svg className={`w-5 h-5 ${isGain ? 'text-green-600' : 'text-red-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isGain ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
              )}
            </svg>
          </div>
        </div>
        <p className={`text-3xl font-bold ${isGain ? 'text-green-600' : 'text-red-600'}`}>
          {formatCurrency(totalGainLoss)}
        </p>
        <p className={`text-sm mt-1 font-semibold ${isGain ? 'text-green-600' : 'text-red-600'}`}>
          {formatPercentage(gainLossPercentage)}
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Last Updated
          </h3>
          <div className="p-2 bg-gray-50 rounded-lg">
            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        {lastUpdated ? (
          <>
            <p className="text-2xl font-bold text-gray-900">
              {lastUpdated.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              })}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {lastUpdated.toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })}
            </p>
          </>
        ) : (
          <p className="text-2xl font-bold text-gray-400">Not synced</p>
        )}
      </div>
    </div>
  );
}
