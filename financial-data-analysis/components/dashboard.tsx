import { OverviewTab } from './tabs/overview'
import { COTTab } from './tabs/cot'
import { MetalsTab } from './tabs/metals'
import { CalendarTab } from './tabs/calendar'
import { SentimentTab } from './tabs/sentiment'

interface DashboardProps {
  activeTab: string
}

export function Dashboard({ activeTab }: DashboardProps) {
  return (
    <main className="flex-1 overflow-y-auto p-6">
      {activeTab === 'overview' && <OverviewTab />}
      {activeTab === 'cot' && <COTTab />}
      {activeTab === 'metals' && <MetalsTab />}
      {activeTab === 'calendar' && <CalendarTab />}
      {activeTab === 'sentiment' && <SentimentTab />}
    </main>
  )
}
