'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Heart, MessageCircle, Share, Flag, MoreVertical, User } from 'lucide-react'
import { cn } from '../../lib/design-system'
import { CommunityPost, Comment } from '../../lib/types'

interface CommunityPostCardProps {
  post: CommunityPost
  variant?: 'withImage' | 'textOnly'
  onLike?: (postId: string) => void
  onComment?: (postId: string, commentText?: string) => void
  onShare?: (postId: string) => void
  onFlag?: (postId: string) => void
  onViewComments?: (postId: string) => void
  className?: string
}

export function CommunityPostCard({
  post,
  variant = 'withImage',
  onLike,
  onComment,
  onShare,
  onFlag,
  onViewComments,
  className
}: CommunityPostCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [likes, setLikes] = useState(post.likes || 0)
  const [showComments, setShowComments] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(prev => isLiked ? prev - 1 : prev + 1)
    onLike?.(post.postId)
  }

  const handleViewComments = () => {
    setShowComments(!showComments)
    onViewComments?.(post.postId)
  }

  return (
    <div className={cn('bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden', className)}>
      {/* Post Header */}
      <div className="flex items-center gap-3 p-4">
        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
          {post.author?.avatar ? (
            <Image
              src={post.author.avatar}
              alt={post.author.name || 'User'}
              width={40}
              height={40}
              className="rounded-full"
            />
          ) : (
            <User className="w-5 h-5 text-gray-400" />
          )}
        </div>

        <div className="flex-1">
          <h3 className="font-medium text-gray-900">{post.author?.name || 'Anonymous Artist'}</h3>
          <p className="text-sm text-gray-500">
            {new Date(post.createdAt).toLocaleDateString()} • {post.author?.subscriptionTier || 'Artist'}
          </p>
        </div>

        <button className="p-1 text-gray-400 hover:text-gray-600">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="text-gray-900 whitespace-pre-wrap">{post.content}</p>

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Post Image */}
      {variant === 'withImage' && post.imageUrl && (
        <div className="relative aspect-video">
          <Image
            src={post.imageUrl}
            alt="Post image"
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* Post Actions */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
        <div className="flex items-center gap-6">
          <button
            onClick={handleLike}
            className={cn(
              'flex items-center gap-2 text-sm transition-colors',
              isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
            )}
          >
            <Heart className={cn('w-4 h-4', isLiked && 'fill-current')} />
            {likes}
          </button>

          <button
            onClick={handleViewComments}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-500 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            {post.comments?.length || 0}
          </button>

          <button
            onClick={() => onShare?.(post.postId)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-500 transition-colors"
          >
            <Share className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={() => onFlag?.(post.postId)}
          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
          title="Report post"
        >
          <Flag className="w-4 h-4" />
        </button>
      </div>

      {/* Comments Section */}
      {showComments && post.comments && post.comments.length > 0 && (
        <div className="border-t border-gray-100">
          {post.comments.slice(0, 3).map((comment) => (
            <div key={comment.commentId} className="flex gap-3 p-3 bg-gray-50">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm text-gray-900">
                    {comment.author?.name || 'Anonymous'}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mt-1">{comment.content}</p>
              </div>
            </div>
          ))}

          {post.comments.length > 3 && (
            <button
              onClick={handleViewComments}
              className="w-full text-center py-2 text-sm text-blue-600 hover:text-blue-700"
            >
              View all {post.comments.length} comments
            </button>
          )}
        </div>
      )}
    </div>
  )
}
