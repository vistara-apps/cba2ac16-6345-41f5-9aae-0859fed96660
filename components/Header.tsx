import { Shield, Palette, Users } from 'lucide-react'
import { cn } from '../lib/design-system'

export function Header() {
  return (
    <header className="bg-surface border-b border-muted/20">
      <div className="container mx-auto px-4 py-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-md">
            <div className="flex items-center space-x-sm">
              <Shield className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-heading text-text">ArtGuard AI</h1>
                <p className="text-caption text-muted">Protect your art, enhance your creativity</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-lg">
            <div className="flex items-center space-x-sm text-muted">
              <Palette className="w-4 h-4" />
              <span className="text-caption">AI Feedback</span>
            </div>
            <div className="flex items-center space-x-sm text-muted">
              <Shield className="w-4 h-4" />
              <span className="text-caption">Infringement Detection</span>
            </div>
            <div className="flex items-center space-x-sm text-muted">
              <Users className="w-4 h-4" />
              <span className="text-caption">Community</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
