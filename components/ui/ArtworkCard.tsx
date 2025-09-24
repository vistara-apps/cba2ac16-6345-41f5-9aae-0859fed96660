'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Heart, MessageCircle, Share, MoreVertical, Eye } from 'lucide-react'
import { cn } from '../../lib/design-system'
import { Artwork } from '../../lib/types'

interface ArtworkCardProps {
  artwork: Artwork
  variant?: 'compact' | 'detailed'
  onLike?: (artworkId: string) => void
  onComment?: (artworkId: string) => void
  onShare?: (artworkId: string) => void
  onView?: (artworkId: string) => void
  className?: string
}

export function ArtworkCard({
  artwork,
  variant = 'detailed',
  onLike,
  onComment,
  onShare,
  onView,
  className
}: ArtworkCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [likes, setLikes] = useState(Math.floor(Math.random() * 50) + 1)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(prev => isLiked ? prev - 1 : prev + 1)
    onLike?.(artwork.artworkId)
  }

  if (variant === 'compact') {
    return (
      <div className={cn('bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden', className)}>
        <div className="relative aspect-square">
          <Image
            src={artwork.uploadUrl}
            alt={artwork.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-3">
          <h3 className="font-medium text-sm text-gray-900 truncate">{artwork.title}</h3>
          <p className="text-xs text-gray-500 mt-1">
            {new Date(artwork.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden', className)}>
      <div className="relative aspect-video">
        <Image
          src={artwork.uploadUrl}
          alt={artwork.title}
          fill
          className="object-cover"
        />
        <button
          onClick={() => onView?.(artwork.artworkId)}
          className="absolute top-3 right-3 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900">{artwork.title}</h3>
            {artwork.description && (
              <p className="text-gray-600 text-sm mt-1 line-clamp-2">{artwork.description}</p>
            )}
            <div className="flex flex-wrap gap-1 mt-2">
              {artwork.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className={cn(
                'flex items-center gap-1 text-sm transition-colors',
                isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
              )}
            >
              <Heart className={cn('w-4 h-4', isLiked && 'fill-current')} />
              {likes}
            </button>

            <button
              onClick={() => onComment?.(artwork.artworkId)}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-500 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {Math.floor(Math.random() * 20)}
            </button>

            <button
              onClick={() => onShare?.(artwork.artworkId)}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-green-500 transition-colors"
            >
              <Share className="w-4 h-4" />
            </button>
          </div>

          <span className="text-xs text-gray-400">
            {new Date(artwork.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  )
}

