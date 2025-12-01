export async function GET() {
  const marketData = [
    { symbol: 'GOLD', price: 2156.50, change: 45.20, changePercent: 2.14, technicalScore: 78, fundamentalScore: 65, sentiment: 72, positioning: 68, macroScore: 70 },
    { symbol: 'SILVER', price: 32.45, change: -0.85, changePercent: -2.55, technicalScore: 52, fundamentalScore: 58, sentiment: 55, positioning: 60, macroScore: 62 },
    { symbol: 'EURUSD', price: 1.0956, change: 0.0045, changePercent: 0.41, technicalScore: 45, fundamentalScore: 51, sentiment: 48, positioning: 52, macroScore: 58 },
    { symbol: 'USDJPY', price: 147.35, change: -1.25, changePercent: -0.84, technicalScore: 65, fundamentalScore: 72, sentiment: 68, positioning: 70, macroScore: 75 },
  ]

  const chartData = [
    { date: 'Nov 15', gold: 2100, silver: 31.80, eurusd: 1.0920, usdjpy: 148.50 },
    { date: 'Nov 16', gold: 2110, silver: 31.95, eurusd: 1.0935, usdjpy: 148.20 },
    { date: 'Nov 17', gold: 2120, silver: 32.10, eurusd: 1.0945, usdjpy: 147.85 },
    { date: 'Nov 18', gold: 2135, silver: 32.25, eurusd: 1.0950, usdjpy: 147.60 },
    { date: 'Nov 19', gold: 2145, silver: 32.35, eurusd: 1.0948, usdjpy: 147.50 },
    { date: 'Nov 20', gold: 2156, silver: 32.45, eurusd: 1.0956, usdjpy: 147.35 },
  ]

  return Response.json({ marketData, chartData })
}
