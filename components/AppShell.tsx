'use client'

import { useState } from 'react'
import { Tabs } from './ui/Tabs'
import { ArtworkUpload } from './ArtworkUpload'
import { InfringementDetector } from './InfringementDetector'
import { ArtisticFeedback } from './ArtisticFeedback'
import { CommunityHub } from './CommunityHub'
import { Header } from './Header'
import { cn } from '../lib/design-system'

export function AppShell() {
  const [activeTab, setActiveTab] = useState<'upload' | 'detect' | 'feedback' | 'community'>('upload')

  const tabs = [
    { id: 'upload', label: 'Upload Art', icon: 'Upload' },
    { id: 'detect', label: 'Detect', icon: 'Search' },
    { id: 'feedback', label: 'Feedback', icon: 'MessageSquare' },
    { id: 'community', label: 'Community', icon: 'Users' },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'upload':
        return <ArtworkUpload />
      case 'detect':
        return <InfringementDetector />
      case 'feedback':
        return <ArtisticFeedback />
      case 'community':
        return <CommunityHub />
      default:
        return <ArtworkUpload />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main className="container mx-auto px-4 py-lg">
        <div className="max-w-4xl mx-auto">
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={(tabId) => setActiveTab(tabId as 'upload' | 'detect' | 'feedback' | 'community')}
          />
          <div className="mt-lg">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  )
}
