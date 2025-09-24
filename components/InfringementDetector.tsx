'use client'

import { useState, useEffect } from 'react'
import { Search, AlertTriangle, CheckCircle, Clock, ExternalLink } from 'lucide-react'
import { cn } from '../lib/design-system'
import { Artwork, Scan, ScanResult } from '../lib/types'
import { ArtworkCard } from './ui/ArtworkCard'

export function InfringementDetector() {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'completed' | 'error'>('idle')
  const [scanResult, setScanResult] = useState<ScanResult | null>(null)
  const [userArtworks, setUserArtworks] = useState<Artwork[]>([])

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Simulate loading user artworks
    const mockArtworks: Artwork[] = [
      {
        artworkId: '1',
        ownerId: 'user1',
        uploadUrl: 'https://picsum.photos/400/300?random=1',
        title: 'Abstract Landscape',
        description: 'A modern take on natural landscapes',
        tags: ['abstract', 'landscape', 'modern'],
        createdAt: new Date(),
      },
      {
        artworkId: '2',
        ownerId: 'user1',
        uploadUrl: 'https://picsum.photos/400/300?random=2',
        title: 'Digital Portrait',
        description: 'AI-generated portrait with traditional influences',
        tags: ['portrait', 'digital', 'AI'],
        createdAt: new Date(),
      },
    ]
    setUserArtworks(mockArtworks)
  }, [])

  const handleScan = async (artworkId: string) => {
    const artwork = userArtworks.find(a => a.artworkId === artworkId)
    if (!artwork) return

    setSelectedArtwork(artwork)
    setScanStatus('scanning')
    setScanResult(null)

    try {
      const response = await fetch('/api/frame/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ artworkId }),
      })

      const result = await response.json()

      if (result.success) {
        setScanResult(result.scan.result)
        setScanStatus('completed')
      } else {
        setScanStatus('error')
        alert('Scan failed: ' + result.error)
      }
    } catch (error) {
      console.error('Scan error:', error)
      setScanStatus('error')
      alert('Scan failed. Please try again.')
    }
  }

  const getStatusIcon = () => {
    switch (scanStatus) {
      case 'scanning':
        return <Clock className="w-5 h-5 text-accent animate-pulse" />
      case 'completed':
        return scanResult?.foundInfringements
          ? <AlertTriangle className="w-5 h-5 text-red-500" />
          : <CheckCircle className="w-5 h-5 text-green-500" />
      case 'error':
        return <AlertTriangle className="w-5 h-5 text-red-500" />
      default:
        return <Search className="w-5 h-5 text-muted" />
    }
  }

  const getStatusText = () => {
    switch (scanStatus) {
      case 'scanning':
        return 'Scanning the web for potential infringements...'
      case 'completed':
        return scanResult?.foundInfringements
          ? `Found ${scanResult.infringementCount} potential infringement${scanResult.infringementCount !== 1 ? 's' : ''}`
          : 'No infringements detected'
      case 'error':
        return 'Scan failed. Please try again.'
      default:
        return 'Select an artwork to scan for infringements'
    }
  }

  return (
    <div className="space-y-lg">
      <div className="text-center">
        <h2 className="text-heading text-text mb-sm">AI Infringement Detector</h2>
        <p className="text-body text-muted">
          Scan the web to identify instances where your artwork is being used without permission
        </p>
      </div>

      {/* Scan Status */}
      <div className="card">
        <div className="flex items-center space-x-sm mb-md">
          {getStatusIcon()}
          <h3 className="text-body font-medium text-text">Scan Status</h3>
        </div>
        <p className="text-caption text-muted">{getStatusText()}</p>

        {scanResult && (
          <div className="mt-md space-y-sm">
            <div className="flex justify-between text-caption">
              <span>Confidence:</span>
              <span className="font-medium">{scanResult.confidence.toFixed(1)}%</span>
            </div>
            {scanResult.foundInfringements && (
              <div className="space-y-sm">
                <p className="text-caption font-medium text-red-600">Found at:</p>
                {scanResult.urls.map((url, index) => (
                  <a
                    key={index}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-sm text-caption text-primary hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>{url}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Artwork Selection */}
      <div className="space-y-md">
        <h3 className="text-body font-medium text-text">Select Artwork to Scan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          {userArtworks.map((artwork) => (
            <ArtworkCard
              key={artwork.artworkId}
              artwork={artwork}
              variant="compact"
            />
          ))}
        </div>
      </div>

      {userArtworks.length === 0 && (
        <div className="text-center py-xl">
          <Search className="w-12 h-12 text-muted mx-auto mb-md" />
          <p className="text-body text-muted">No artworks uploaded yet.</p>
          <p className="text-caption text-muted">Upload your artwork first to scan for infringements.</p>
        </div>
      )}
    </div>
  )
}
