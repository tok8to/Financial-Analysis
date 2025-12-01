'use client'

import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface PriceData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  highLow: {
    day: { high: number; low: number }
    week: { high: number; low: number }
    month: { high: number; low: number }
    year: { high: number; low: number }
  }
  chartData: any[]
}

type TimeFrame = 'day' | 'week' | 'month' | 'year'

export function MetalsTab() {
  const [priceData, setPriceData] = useState<PriceData[]>([])
  const [selectedSymbol, setSelectedSymbol] = useState('GOLD')
  const [timeframe, setTimeframe] = useState<TimeFrame>('week')

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/metals-data')
      const data = await res.json()
      setPriceData(data)
    }
    fetchData()
  }, [])

  const selected = priceData.find(item => item.symbol === selectedSymbol)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Metals & Currencies</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {priceData.map(item => (
            <button
              key={item.symbol}
              onClick={() => setSelectedSymbol(item.symbol)}
              className={`p-3 rounded-lg border transition-colors ${
                selectedSymbol === item.symbol
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card border-border text-foreground hover:border-accent'
              }`}
            >
              <div className="text-sm font-semibold">{item.symbol}</div>
              <div className="text-xs">${item.price.toFixed(2)}</div>
            </button>
          ))}
        </div>

        {selected && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-xs text-muted-foreground mb-1">Current Price</div>
                <div className="text-2xl font-bold text-foreground">${selected.price.toFixed(2)}</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-xs text-muted-foreground mb-1">Change</div>
                <div className={`text-2xl font-bold ${selected.changePercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {selected.changePercent >= 0 ? '+' : ''}{selected.changePercent.toFixed(2)}%
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <div className="text-xs text-muted-foreground">High</div>
                  <select
                    value={timeframe}
                    onChange={(e) => setTimeframe(e.target.value as TimeFrame)}
                    className="text-xs bg-background border border-border rounded px-2 py-1 text-foreground"
                  >
                    <option value="day">Day</option>
                    <option value="week">Week</option>
                    <option value="month">Month</option>
                    <option value="year">Year</option>
                  </select>
                </div>
                <div className="text-2xl font-bold text-foreground">${selected.highLow[timeframe].high.toFixed(2)}</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-xs text-muted-foreground mb-1">Low</div>
                <div className="text-2xl font-bold text-foreground">${selected.highLow[timeframe].low.toFixed(2)}</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Price Chart</h3>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={selected.chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--foreground)' }} />
                  <Line type="monotone" dataKey="price" stroke="var(--accent)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
