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

    const result = await yahooFinance.quoteSummary(symbol, { modules: ['price'] });

    if (!result || !result.price || !result.price.regularMarketPrice) {
      return NextResponse.json(
        { error: `Unable to fetch data for symbol: ${symbol}` },
        { status: 404 }
      );
    }

    return NextResponse.json({
      symbol: symbol,
      cmp: result.price.regularMarketPrice,
      currency: result.price.currency || 'INR',
      timestamp: Date.now(),
      marketState: result.price.marketState,
    });
  } catch (error: any) {
    console.error('Error fetching stock data from Yahoo Finance:', error);
    return NextResponse.json(
      {
        error: 'Failed to fetch stock data',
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
          const result = await yahooFinance.quoteSummary(symbol, { modules: ['price'] });
          return {
            symbol,
            cmp: result.price?.regularMarketPrice || null,
            currency: result.price?.currency || 'INR',
            success: true,
          };
        } catch (error) {
          return {
            symbol,
            cmp: null,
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
          cmp: null,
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
    console.error('Error in batch stock fetch:', error);
    return NextResponse.json(
      {
        error: 'Failed to fetch stock data',
        message: error.message || 'Unknown error',
      },
      { status: 500 }
    );
  }
}
