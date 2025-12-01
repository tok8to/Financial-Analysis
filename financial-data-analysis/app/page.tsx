'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/header'
import { Sidebar } from '@/components/sidebar'
import { AuthModal } from '@/components/auth-modal'
import { Dashboard } from '@/components/dashboard'

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    const user = localStorage.getItem('forv_user')
    if (user) {
      setIsAuthenticated(true)
      setCurrentUser(user)
    }
  }, [])

  if (!isAuthenticated) {
    return <AuthModal onAuthenticate={(user) => {
      setCurrentUser(user)
      setIsAuthenticated(true)
      localStorage.setItem('forv_user', user)
    }} />
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={currentUser} onLogout={() => {
          setIsAuthenticated(false)
          setCurrentUser(null)
          localStorage.removeItem('forv_user')
        }} />
        <Dashboard activeTab={activeTab} />
      </div>
    </div>
  )
}
