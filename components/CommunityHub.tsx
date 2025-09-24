'use client'

import { useState, useEffect } from 'react'
import { Users, Heart, MessageCircle, Flag, Plus } from 'lucide-react'
import { cn } from '../lib/design-system'
import { CommunityPost, Comment } from '../lib/types'
import { CommunityPostCard } from './ui/CommunityPostCard'

export function CommunityHub() {
  const [posts, setPosts] = useState<CommunityPost[]>([])
  const [showCreatePost, setShowCreatePost] = useState(false)

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockPosts: CommunityPost[] = [
      {
        postId: '1',
        authorId: 'user1',
        content: 'Just finished this new piece! Would love some feedback on the color balance. What do you think works well and what could be improved?',
        imageUrl: 'https://picsum.photos/600/400?random=1',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        likes: 12,
        comments: [
          {
            commentId: '1',
            postId: '1',
            authorId: 'user2',
            content: 'Love the composition! The colors are vibrant and really pop.',
            createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
          },
          {
            commentId: '2',
            postId: '1',
            authorId: 'user3',
            content: 'The lighting is fantastic. Have you considered adding more contrast?',
            createdAt: new Date(Date.now() - 30 * 60 * 1000),
          },
        ],
        author: {
          userId: 'user1',
          farcasterId: 'artist1',
          name: 'Alex Rivera',
          avatar: 'https://picsum.photos/40/40?random=user1',
          profileUrl: 'https://picsum.photos/40/40?random=user1',
          subscriptionTier: 'free',
          createdAt: new Date(),
        },
      },
      {
        postId: '2',
        authorId: 'user2',
        content: 'Sharing my latest digital artwork. This one took me about 3 weeks to complete. The theme is urban exploration and forgotten spaces.',
        imageUrl: 'https://picsum.photos/600/400?random=2',
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
        likes: 8,
        comments: [
          {
            commentId: '3',
            postId: '2',
            authorId: 'user1',
            content: 'This is incredible! The level of detail is amazing.',
            createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
          },
        ],
        author: {
          userId: 'user2',
          farcasterId: 'artist2',
          name: 'Sarah Chen',
          avatar: 'https://picsum.photos/40/40?random=user2',
          profileUrl: 'https://picsum.photos/40/40?random=user2',
          subscriptionTier: 'pro',
          createdAt: new Date(),
        },
      },
      {
        postId: '3',
        authorId: 'user3',
        content: 'Quick tip for fellow artists: When working with complementary colors, try adjusting the saturation of one color to create different moods. Here\'s an example from my recent work.',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        likes: 15,
        comments: [],
        author: {
          userId: 'user3',
          farcasterId: 'artist3',
          name: 'Marcus Johnson',
          avatar: 'https://picsum.photos/40/40?random=user3',
          profileUrl: 'https://picsum.photos/40/40?random=user3',
          subscriptionTier: 'premium',
          createdAt: new Date(),
        },
      },
    ]
    setPosts(mockPosts)
  }, [])

  const handleLike = (postId: string) => {
    setPosts(posts.map(post =>
      post.postId === postId
        ? { ...post, likes: post.likes + 1 }
        : post
    ))
  }

  const handleComment = (postId: string, commentText?: string) => {
    if (!commentText) {
      // For now, just add a generic comment
      commentText = 'Great work! 👍'
    }

    const newComment: Comment = {
      commentId: `comment-${Date.now()}`,
      postId,
      authorId: 'current-user', // TODO: Get from auth
      content: commentText,
      createdAt: new Date(),
    }

    setPosts(posts.map(post =>
      post.postId === postId
        ? { ...post, comments: [...post.comments, newComment] }
        : post
    ))
  }

  const handleFlag = (postId: string) => {
    // TODO: Implement flagging logic
    console.log('Flagging post:', postId)
  }

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading text-text mb-sm">Community Hub</h2>
          <p className="text-body text-muted">
            Share your work, get feedback, and connect with fellow artists
          </p>
        </div>

        <button
          onClick={() => setShowCreatePost(true)}
          className="btn-primary flex items-center space-x-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Share Work</span>
        </button>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
        <div className="card text-center">
          <Users className="w-8 h-8 text-primary mx-auto mb-sm" />
          <div className="text-2xl font-bold text-text">1,247</div>
          <div className="text-caption text-muted">Active Artists</div>
        </div>
        <div className="card text-center">
          <Heart className="w-8 h-8 text-accent mx-auto mb-sm" />
          <div className="text-2xl font-bold text-text">5,632</div>
          <div className="text-caption text-muted">Posts This Week</div>
        </div>
        <div className="card text-center">
          <Flag className="w-8 h-8 text-red-500 mx-auto mb-sm" />
          <div className="text-2xl font-bold text-text">89</div>
          <div className="text-caption text-muted">Infringements Reported</div>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="space-y-md">
        {posts.map((post) => (
          <CommunityPostCard
            key={post.postId}
            post={post}
            onLike={handleLike}
            onComment={handleComment}
            onFlag={handleFlag}
          />
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-xl">
          <Users className="w-12 h-12 text-muted mx-auto mb-md" />
          <p className="text-body text-muted">No posts yet.</p>
          <p className="text-caption text-muted">Be the first to share your artwork with the community!</p>
        </div>
      )}
    </div>
  )
}
