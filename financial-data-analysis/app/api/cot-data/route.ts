export async function GET() {
  const data = [
    {
      symbol: 'GOLD',
      commercials: 35,
      largeSpec: 45,
      smallSpec: 20,
      netPosition: 8500,
    },
    {
      symbol: 'SILVER',
      commercials: 42,
      largeSpec: 38,
      smallSpec: 20,
      netPosition: -2300,
    },
    {
      symbol: 'CRUDE',
      commercials: 38,
      largeSpec: 42,
      smallSpec: 20,
      netPosition: 5200,
    },
    {
      symbol: 'EURUSD',
      commercials: 40,
      largeSpec: 40,
      smallSpec: 20,
      netPosition: 3800,
    },
  ]

  return Response.json(data)
}
