export async function GET() {
  const sentiment = [
    {
      symbol: 'GOLD',
      sentiment: 72,
      bullishPercent: 72,
      bearishPercent: 18,
      neutralPercent: 10,
      technicalScore: 78,
      fundamentalScore: 65,
    },
    {
      symbol: 'SILVER',
      sentiment: 55,
      bullishPercent: 55,
      bearishPercent: 35,
      neutralPercent: 10,
      technicalScore: 52,
      fundamentalScore: 58,
    },
    {
      symbol: 'EURUSD',
      sentiment: 48,
      bullishPercent: 48,
      bearishPercent: 42,
      neutralPercent: 10,
      technicalScore: 45,
      fundamentalScore: 51,
    },
  ]

  const radar = [
    { name: 'Technical', value: 72 },
    { name: 'Fundamental', value: 65 },
    { name: 'Sentiment', value: 58 },
    { name: 'Positioning', value: 62 },
    { name: 'Macro', value: 70 },
  ]

  return Response.json({ sentiment, radar })
}
