'use client'

import { useState, useEffect } from 'react'
import { MessageSquare, Sparkles, ThumbsUp, ThumbsDown, Save } from 'lucide-react'
import { cn } from '../lib/design-system'
import { Artwork, FeedbackSession } from '../lib/types'
import { ArtworkCard } from './ui/ArtworkCard'
import { AIResponse } from './ui/AIResponse'

export function ArtisticFeedback() {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)
  const [feedbackType, setFeedbackType] = useState<'composition' | 'color' | 'emotional' | 'technical' | 'general'>('general')
  const [feedback, setFeedback] = useState<FeedbackSession | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [userArtworks, setUserArtworks] = useState<Artwork[]>([])

  // Mock data - replace with actual API calls
  useEffect(() => {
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

  const handleRequestFeedback = async (artworkId: string) => {
    const artwork = userArtworks.find(a => a.artworkId === artworkId)
    if (!artwork) return

    setSelectedArtwork(artwork)
    setIsGenerating(true)
    setFeedback(null)

    try {
      const response = await fetch('/api/frame/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          artworkId,
          focus: feedbackType
        }),
      })

      const result = await response.json()

      if (result.success) {
        setFeedback(result.feedback)
        setIsGenerating(false)
      } else {
        setIsGenerating(false)
        alert('Feedback generation failed: ' + result.error)
      }
    } catch (error) {
      console.error('Feedback error:', error)
      setIsGenerating(false)
      alert('Feedback generation failed. Please try again.')
    }
  }

  const generateMockFeedback = (type: string): string => {
    const feedbacks = {
      composition: "Your composition shows strong use of the rule of thirds, creating excellent visual balance. The focal point is well-defined, and the negative space works harmoniously with the positive elements. Consider strengthening the foreground interest to create more depth.",
      color: "The color palette is sophisticated with excellent contrast between warm and cool tones. The saturation levels are well-balanced, and you've used color temperature effectively to guide the viewer's eye. The muted background colors provide a perfect complement to the vibrant focal elements.",
      emotional: "This piece evokes a sense of tranquility and contemplation. The soft, flowing lines and gentle color transitions create an atmosphere of peace. The composition draws the viewer in gently, allowing for a meditative experience that resonates on an emotional level.",
      technical: "Your technical execution is impressive, particularly in the handling of light and shadow. The brushwork shows confidence and control, with varied pressure creating interesting texture. The perspective is accurate, and the proportions are well-maintained throughout.",
      general: "This is a compelling piece that demonstrates both technical skill and artistic vision. The concept is original and well-executed. The overall impact is strong, with each element contributing to a cohesive whole. Consider exploring how this style might evolve in your future work."
    }
    return feedbacks[type as keyof typeof feedbacks] || feedbacks.general
  }

  const handleSaveFeedback = () => {
    // TODO: Implement save logic
    console.log('Saving feedback:', feedback)
  }

  const feedbackTypes = [
    { value: 'general', label: 'General', icon: Sparkles },
    { value: 'composition', label: 'Composition', icon: MessageSquare },
    { value: 'color', label: 'Color Theory', icon: MessageSquare },
    { value: 'emotional', label: 'Emotional Impact', icon: MessageSquare },
    { value: 'technical', label: 'Technical Skills', icon: MessageSquare },
  ]

  return (
    <div className="space-y-lg">
      <div className="text-center">
        <h2 className="text-heading text-text mb-sm">AI Artistic Feedback</h2>
        <p className="text-body text-muted">
          Get AI-powered insights and suggestions to refine your creative work
        </p>
      </div>

      {/* Feedback Type Selection */}
      <div className="card">
        <h3 className="text-body font-medium text-text mb-md">Choose Feedback Focus</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-sm">
          {feedbackTypes.map((type) => {
            const Icon = type.icon
            return (
              <button
                key={type.value}
                onClick={() => setFeedbackType(type.value as any)}
                className={cn(
                  'flex flex-col items-center space-y-xs p-md rounded-lg border-2 transition-colors',
                  feedbackType === type.value
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-muted hover:border-primary/50 text-muted'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{type.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* AI Feedback Display */}
      {feedback && selectedArtwork && (
        <div className="card">
          <div className="flex items-start space-x-md mb-md">
            <img
              src={selectedArtwork.uploadUrl}
              alt={selectedArtwork.title}
              className="w-20 h-20 object-cover rounded-md"
            />
            <div className="flex-1">
              <h3 className="text-body font-medium text-text">{selectedArtwork.title}</h3>
              <p className="text-caption text-muted capitalize">{feedback.type} Feedback</p>
            </div>
          </div>

          <AIResponse
            type="feedback"
            title="AI Artistic Feedback"
            content={feedback.feedbackText}
            timestamp={feedback.feedbackDate}
          />

          <div className="flex items-center justify-between mt-md pt-md border-t border-muted/20">
            <div className="flex items-center space-x-sm">
              <button className="flex items-center space-x-xs text-muted hover:text-green-600 transition-colors">
                <ThumbsUp className="w-4 h-4" />
                <span className="text-xs">Helpful</span>
              </button>
              <button className="flex items-center space-x-xs text-muted hover:text-red-600 transition-colors">
                <ThumbsDown className="w-4 h-4" />
                <span className="text-xs">Not helpful</span>
              </button>
            </div>

            <button
              onClick={handleSaveFeedback}
              className="flex items-center space-x-xs btn-primary px-md py-xs text-xs"
            >
              <Save className="w-3 h-3" />
              <span>Save Feedback</span>
            </button>
          </div>
        </div>
      )}

      {/* Artwork Selection */}
      <div className="space-y-md">
        <h3 className="text-body font-medium text-text">Select Artwork for Feedback</h3>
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
          <MessageSquare className="w-12 h-12 text-muted mx-auto mb-md" />
          <p className="text-body text-muted">No artworks uploaded yet.</p>
          <p className="text-caption text-muted">Upload your artwork first to get AI feedback.</p>
        </div>
      )}
    </div>
  )
}
