'use client'

import { useEffect, useState } from 'react'

interface CalendarEvent {
  date: string
  time: string
  country: string
  event: string
  forecast: string
  previous: string
  impact: 'high' | 'medium' | 'low'
}

export function CalendarTab() {
  const [events, setEvents] = useState<CalendarEvent[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/economic-calendar')
      const data = await res.json()
      setEvents(data)
    }
    fetchData()
  }, [])

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'text-red-500 bg-red-500/10'
      case 'medium':
        return 'text-yellow-500 bg-yellow-500/10'
      case 'low':
        return 'text-green-500 bg-green-500/10'
      default:
        return ''
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Economic Calendar</h2>
        <p className="text-muted-foreground mb-6">Upcoming economic events and data releases</p>

        <div className="space-y-3">
          {events.map((event, idx) => (
            <div key={idx} className="bg-card border border-border rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                <div>
                  <div className="text-xs text-muted-foreground">Date & Time</div>
                  <div className="font-semibold text-foreground">{event.date}</div>
                  <div className="text-sm text-muted-foreground">{event.time}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Country</div>
                  <div className="font-semibold text-foreground">{event.country}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Event</div>
                  <div className="font-semibold text-foreground">{event.event}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Forecast</div>
                  <div className="font-semibold text-foreground">{event.forecast}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Previous</div>
                  <div className="font-semibold text-foreground">{event.previous}</div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getImpactColor(event.impact)}`}>
                    {event.impact.charAt(0).toUpperCase() + event.impact.slice(1)} Impact
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
