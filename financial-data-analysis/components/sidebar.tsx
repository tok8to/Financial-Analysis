interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

const tabs = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'cot', label: 'COT Positioning', icon: '📈' },
  { id: 'metals', label: 'Metals & Currencies', icon: '💎' },
  { id: 'calendar', label: 'Economic Calendar', icon: '📅' },
  { id: 'sentiment', label: 'Sentiment Analysis', icon: '📉' },
]

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border overflow-y-auto">
      <div className="p-6">
        <div className="text-2xl font-bold text-sidebar-primary mb-8">ForV</div>
        <nav className="space-y-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-border'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  )
}
