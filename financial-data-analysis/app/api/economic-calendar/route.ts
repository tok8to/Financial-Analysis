export async function GET() {
  const events = [
    {
      date: '2025-11-20',
      time: '14:30',
      country: 'US',
      event: 'Initial Jobless Claims',
      forecast: '215K',
      previous: '218K',
      impact: 'high' as const,
    },
    {
      date: '2025-11-20',
      time: '15:00',
      country: 'EU',
      event: 'Core CPI YoY',
      forecast: '2.1%',
      previous: '2.0%',
      impact: 'high' as const,
    },
    {
      date: '2025-11-21',
      time: '13:00',
      country: 'US',
      event: 'Existing Home Sales',
      forecast: '4.15M',
      previous: '4.19M',
      impact: 'medium' as const,
    },
    {
      date: '2025-11-21',
      time: '20:00',
      country: 'US',
      event: 'Fed Speakers',
      forecast: 'N/A',
      previous: 'N/A',
      impact: 'high' as const,
    },
    {
      date: '2025-11-22',
      time: '10:00',
      country: 'US',
      event: 'Consumer Confidence',
      forecast: '105.5',
      previous: '108.0',
      impact: 'medium' as const,
    },
    {
      date: '2025-11-22',
      time: '16:00',
      country: 'US',
      event: 'Flash Manufacturing PMI',
      forecast: '49.2',
      previous: '48.8',
      impact: 'low' as const,
    },
  ]

  return Response.json(events)
}
