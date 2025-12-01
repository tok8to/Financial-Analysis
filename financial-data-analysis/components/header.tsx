interface HeaderProps {
  user: string | null
  onLogout: () => void
}

export function Header({ user, onLogout }: HeaderProps) {
  return (
    <header className="border-b border-border bg-card px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-foreground">ForV Agent</h1>
        <p className="text-sm text-muted-foreground">Financial Intelligence Dashboard</p>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">Welcome, {user}</span>
        <button
          onClick={onLogout}
          className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-medium"
        >
          Logout
        </button>
      </div>
    </header>
  )
}
