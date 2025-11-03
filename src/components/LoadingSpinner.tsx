export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mb-4"></div>
        <p className="text-lg text-gray-600 font-medium">Loading portfolio data...</p>
        <p className="text-sm text-gray-500 mt-2">Fetching real-time stock prices</p>
      </div>
    </div>
  );
}
