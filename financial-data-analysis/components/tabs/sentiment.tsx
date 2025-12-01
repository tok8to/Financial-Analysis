'use client'

import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface SentimentData {
  symbol: string
  sentiment: number
  bullishPercent: number
  bearishPercent: number
  neutralPercent: number
  technicalScore: number
  fundamentalScore: number
}

export function SentimentTab() {
  const [sentimentData, setSentimentData] = useState<SentimentData[]>([])
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/sentiment-data')
      const data = await res.json()
      setSentimentData(data.sentiment)
      const chart = data.sentiment.map((item: SentimentData) => ({
        symbol: item.symbol,
        bullish: item.bullishPercent,
        bearish: item.bearishPercent,
        neutral: item.neutralPercent,
      }))
      setChartData(chart)
    }
    fetchData()
  }, [])

  const getSentimentColor = (sentiment: number) => {
    if (sentiment > 60) return 'text-green-500'
    if (sentiment < 40) return 'text-red-500'
    return 'text-yellow-500'
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Sentiment & Analysis</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {sentimentData.map(item => (
            <div key={item.symbol} className="bg-card border border-border rounded-lg p-4">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-foreground">{item.symbol}</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Sentiment</span>
                  <span className={`text-lg font-bold ${getSentimentColor(item.sentiment)}`}>{item.sentiment}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div className={`h-3 rounded-full ${item.sentiment > 60 ? 'bg-green-500' : item.sentiment < 40 ? 'bg-red-500' : 'bg-yellow-500'}`} style={{ width: `${item.sentiment}%` }} />
                </div>

                <div className="pt-3 border-t border-border">
                  <div className="text-xs text-muted-foreground mb-2">Position Breakdown</div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Bullish</span>
                      <span className="text-green-500">{item.bullishPercent}%</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Bearish</span>
                      <span className="text-red-500">{item.bearishPercent}%</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Neutral</span>
                      <span className="text-yellow-500">{item.neutralPercent}%</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border">
                  <div className="text-xs text-muted-foreground mb-2">Scores</div>
                  <div className="flex justify-between">
                    <div>
                      <div className="text-xs text-muted-foreground">Technical</div>
                      <div className="text-sm font-bold text-primary">{item.technicalScore}/100</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Fundamental</div>
                      <div className="text-sm font-bold text-accent">{item.fundamentalScore}/100</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Position Breakdown by Asset</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis type="number" stroke="var(--muted-foreground)" />
              <YAxis dataKey="symbol" type="category" stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--foreground)' }} />
              <Bar dataKey="bullish" fill="var(--chart-2)" stackId="a" />
              <Bar dataKey="neutral" fill="var(--chart-3)" stackId="a" />
              <Bar dataKey="bearish" fill="var(--chart-1)" stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
