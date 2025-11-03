# Portfolio Dashboard

A dynamic stock portfolio dashboard built with Next.js that displays real-time stock data, portfolio performance, and sector-wise analysis.

## Features

- Real-time stock price updates
- Portfolio performance tracking with gain/loss indicators
- Sector-wise grouping and summaries
- Live data fetching from Yahoo Finance
- Responsive design with Tailwind CSS

## Tech Stack

- **Frontend:** Next.js, React, TypeScript
- **Styling:** Tailwind CSS
- **Data Fetching:** Yahoo Finance API via yahoo-finance2
- **Table:** TanStack React Table

## Getting Started

### Prerequisites

Make sure you have Node.js installed on your system (version 18 or higher recommended).

### Installation

1. Clone the repository and navigate to the project folder:
```bash
cd portfolio-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and go to:
```
http://localhost:3000
```

The dashboard will automatically fetch and display your portfolio data.

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm start` - Run the production build
- `npm run lint` - Run ESLint to check code quality

## How It Works

The dashboard fetches real-time stock prices from Yahoo Finance and displays:
- Current Market Price (CMP)
- Present Value (CMP × Quantity)
- Gain/Loss (Present Value - Investment)
- Portfolio percentage allocation

Data updates automatically every 15 seconds to keep your portfolio information current.

## Project Structure

```
portfolio-dashboard/
├── src/
│   ├── app/              # Next.js app directory
│   ├── components/       # React components
│   ├── lib/              # Utility functions and API calls
│   └── types/            # TypeScript type definitions
├── public/               # Static assets
└── package.json          # Project dependencies
```

## Notes

- The dashboard uses the unofficial `yahoo-finance2` library since Yahoo Finance doesn't provide an official public API
- Stock prices are fetched in real-time but may have slight delays depending on market conditions
- Make sure you have a stable internet connection for real-time data updates
