import { NextRequest, NextResponse } from 'next/server';
import YahooFinance from 'yahoo-finance2';

const yahooFinance = new YahooFinance();

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const symbol = searchParams.get('symbol');

    if (!symbol) {
      return NextResponse.json(
        { error: 'Stock symbol is required' },
        { status: 400 }
      );
    }

    const quoteSummary = await yahooFinance.quoteSummary(symbol, {
      modules: ['defaultKeyStatistics', 'earnings', 'financialData'],
    });

    const peRatio =
      quoteSummary.defaultKeyStatistics?.trailingPE ||
      quoteSummary.defaultKeyStatistics?.forwardPE ||
      null;

    const earningsData = quoteSummary.earnings?.financialsChart?.quarterly;
    let latestEarnings = 'N/A';

    if (earningsData && earningsData.length > 0) {
      const latest = earningsData[earningsData.length - 1];
      if (latest.earnings && latest.date) {
        latestEarnings = `${latest.earnings.fmt || latest.earnings.raw} (${
          latest.date
        })`;
      }
    }

    return NextResponse.json({
      symbol: symbol,
      peRatio: peRatio,
      latestEarnings: latestEarnings,
      timestamp: Date.now(),
    });
  } catch (error: any) {
    console.error('Error fetching financial data:', error);
    return NextResponse.json(
      {
        error: 'Failed to fetch financial data',
        message: error.message || 'Unknown error',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { symbols } = body;

    if (!symbols || !Array.isArray(symbols) || symbols.length === 0) {
      return NextResponse.json(
        { error: 'Array of stock symbols is required' },
        { status: 400 }
      );
    }

    const results = await Promise.allSettled(
      symbols.map(async (symbol: string) => {
        try {
          const quoteSummary = await yahooFinance.quoteSummary(symbol, {
            modules: ['defaultKeyStatistics', 'earnings', 'financialData'],
          });

          const peRatio =
            quoteSummary.defaultKeyStatistics?.trailingPE ||
            quoteSummary.defaultKeyStatistics?.forwardPE ||
            null;

          const earningsData =
            quoteSummary.earnings?.financialsChart?.quarterly;
          let latestEarnings = 'N/A';

          if (earningsData && earningsData.length > 0) {
            const latest = earningsData[earningsData.length - 1];
            if (latest.earnings && latest.date) {
              latestEarnings = `${latest.earnings.fmt || latest.earnings.raw} (${
                latest.date
              })`;
            }
          }

          return {
            symbol,
            peRatio,
            latestEarnings,
            success: true,
          };
        } catch (error) {
          return {
            symbol,
            peRatio: null,
            latestEarnings: 'N/A',
            error: 'Failed to fetch',
            success: false,
          };
        }
      })
    );

    const data = results.map((result) => {
      if (result.status === 'fulfilled') {
        return result.value;
      } else {
        return {
          symbol: 'unknown',
          peRatio: null,
          latestEarnings: 'N/A',
          error: result.reason,
          success: false,
        };
      }
    });

    return NextResponse.json({
      data,
      timestamp: Date.now(),
    });
  } catch (error: any) {
    console.error('Error in batch financial data fetch:', error);
    return NextResponse.json(
      {
        error: 'Failed to fetch financial data',
        message: error.message || 'Unknown error',
      },
      { status: 500 }
    );
  }
}
