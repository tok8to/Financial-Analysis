'use client'

import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'

interface COTData {
  symbol: string
  commercials: number
  largeSpec: number
  smallSpec: number
  netPosition: number
}

export function COTTab() {
  const [cotData, setCotData] = useState<COTData[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/cot-data')
      const data = await res.json()
      setCotData(data)
    }
    fetchData()
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">COT Positioning</h2>
        <p className="text-muted-foreground mb-6">Commitment of Traders positioning analysis for major contracts</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {cotData.slice(0, 4).map(item => (
            <div key={item.symbol} className="bg-card border border-border rounded-lg p-4">
              <h3 className="text-lg font-semibold text-foreground mb-4">{item.symbol}</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Commercials</span>
                  <span className="text-sm font-medium text-foreground">{item.commercials}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-chart-1 h-2 rounded-full" style={{ width: `${item.commercials}%` }} />
                </div>
                
                <div className="flex justify-between mt-4">
                  <span className="text-sm text-muted-foreground">Large Specs</span>
                  <span className="text-sm font-medium text-foreground">{item.largeSpec}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-chart-2 h-2 rounded-full" style={{ width: `${item.largeSpec}%` }} />
                </div>

                <div className="flex justify-between mt-4">
                  <span className="text-sm text-muted-foreground">Small Specs</span>
                  <span className="text-sm font-medium text-foreground">{item.smallSpec}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-chart-3 h-2 rounded-full" style={{ width: `${item.smallSpec}%` }} />
                </div>

                <div className="mt-4 pt-3 border-t border-border">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium text-foreground">Net Position</span>
                    <span className={`text-sm font-bold ${item.netPosition > 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {item.netPosition > 0 ? '+' : ''}{item.netPosition}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Net Positioning Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={cotData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="symbol" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--foreground)' }} />
              <Line type="monotone" dataKey="netPosition" stroke="var(--primary)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
