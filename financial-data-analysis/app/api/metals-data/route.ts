export async function GET() {
  const data = [
    {
      symbol: 'GOLD',
      name: 'Gold',
      price: 2156.50,
      change: 45.20,
      changePercent: 2.14,
      highLow: {
        day: { high: 2165.00, low: 2148.30 },
        week: { high: 2180.50, low: 2120.00 },
        month: { high: 2185.75, low: 2090.00 },
        year: { high: 2425.30, low: 1810.70 },
      },
      chartData: [
        { date: 'Day 1', price: 2100 },
        { date: 'Day 2', price: 2110 },
        { date: 'Day 3', price: 2120 },
        { date: 'Day 4', price: 2135 },
        { date: 'Day 5', price: 2145 },
        { date: 'Day 6', price: 2156 },
      ],
    },
    {
      symbol: 'SILVER',
      name: 'Silver',
      price: 32.45,
      change: -0.85,
      changePercent: -2.55,
      highLow: {
        day: { high: 33.20, low: 32.10 },
        week: { high: 33.75, low: 31.50 },
        month: { high: 34.50, low: 31.00 },
        year: { high: 35.80, low: 22.40 },
      },
      chartData: [
        { date: 'Day 1', price: 31.80 },
        { date: 'Day 2', price: 31.95 },
        { date: 'Day 3', price: 32.10 },
        { date: 'Day 4', price: 32.25 },
        { date: 'Day 5', price: 32.35 },
        { date: 'Day 6', price: 32.45 },
      ],
    },
    {
      symbol: 'COPPER',
      name: 'Copper',
      price: 4.25,
      change: 0.15,
      changePercent: 3.65,
      highLow: {
        day: { high: 4.30, low: 4.18 },
        week: { high: 4.35, low: 4.10 },
        month: { high: 4.45, low: 3.95 },
        year: { high: 5.10, low: 3.45 },
      },
      chartData: [
        { date: 'Day 1', price: 4.05 },
        { date: 'Day 2', price: 4.10 },
        { date: 'Day 3', price: 4.15 },
        { date: 'Day 4', price: 4.20 },
        { date: 'Day 5', price: 4.22 },
        { date: 'Day 6', price: 4.25 },
      ],
    },
    {
      symbol: 'EURUSD',
      name: 'EUR/USD',
      price: 1.0956,
      change: 0.0045,
      changePercent: 0.41,
      highLow: {
        day: { high: 1.0970, low: 1.0940 },
        week: { high: 1.1020, low: 1.0920 },
        month: { high: 1.1050, low: 1.0850 },
        year: { high: 1.1250, low: 0.9850 },
      },
      chartData: [
        { date: 'Day 1', price: 1.0920 },
        { date: 'Day 2', price: 1.0925 },
        { date: 'Day 3', price: 1.0935 },
        { date: 'Day 4', price: 1.0940 },
        { date: 'Day 5', price: 1.0950 },
        { date: 'Day 6', price: 1.0956 },
      ],
    },
  ]

  return Response.json(data)
}
