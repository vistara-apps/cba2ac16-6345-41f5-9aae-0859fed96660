// Data Models for ArtGuard AI

export interface Project {
  projectId: string
  name: string
  description?: string
  ownerId: string
  createdAt: Date
  artworks?: Artwork[]
}

export interface User {
  userId: string
  farcasterId: string
  name?: string
  avatar?: string
  profileUrl?: string
  subscriptionTier: 'free' | 'pro' | 'premium'
  createdAt: Date
  projects?: Project[]
  scans?: Scan[]
}

export interface Artwork {
  artworkId: string
  ownerId: string
  uploadUrl: string
  title: string
  description?: string
  tags: string[]
  createdAt: Date
  owner?: User
  infringementReports?: InfringementReport[]
  feedbackSessions?: FeedbackSession[]
}

export interface Scan {
  scanId: string
  artworkId: string
  scannedUrl: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  result?: ScanResult
  createdAt: Date
  artwork?: Artwork
}

export interface ScanResult {
  foundInfringements: boolean
  infringementCount: number
  urls: string[]
  confidence: number
  details: string
}

export interface InfringementReport {
  reportId: string
  scanId: string
  reporterId: string
  url: string
  reportDate: Date
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed'
  scan?: Scan
}

export interface FeedbackSession {
  feedbackId: string
  artworkId: string
  feedbackText: string
  feedbackDate: Date
  type: 'composition' | 'color' | 'emotional' | 'technical' | 'general'
  artwork?: Artwork
}

// UI Component Types
export interface ArtworkCardProps {
  artwork: Artwork
  variant?: 'compact' | 'detailed'
  onScan?: (artworkId: string) => void
  onFeedback?: (artworkId: string) => void
}

export interface AIResponseProps {
  type: 'feedback' | 'infringement'
  content: string
  confidence?: number
  urls?: string[]
}

export interface CommunityPostProps {
  post: CommunityPost
  variant?: 'withImage' | 'textOnly'
  onLike?: (postId: string) => void
  onComment?: (postId: string, comment: string) => void
  onFlag?: (postId: string) => void
}

export interface CommunityPost {
  postId: string
  authorId: string
  content: string
  imageUrl?: string
  tags?: string[]
  createdAt: Date
  likes: number
  comments: Comment[]
  author?: User
}

export interface Comment {
  commentId: string
  postId: string
  authorId: string
  content: string
  createdAt: Date
  author?: User
}

// API Types
export interface FrameContext {
  fid: number
  username: string
  displayName: string
  pfpUrl?: string
  followerCount: number
  followingCount: number
}

export interface FrameAction {
  type: 'post' | 'post_redirect'
  postUrl?: string
  redirectUrl?: string
}

// Subscription Types
export interface SubscriptionPlan {
  tier: 'free' | 'pro' | 'premium'
  name: string
  price: number
  features: string[]
  limits: {
    scansPerMonth: number
    feedbackPerMonth: number
    storageGB: number
  }
}

// Error Types
export interface APIError {
  code: string
  message: string
  details?: any
}

// Form Types
export interface ArtworkUploadForm {
  title: string
  description?: string
  tags: string[]
  file: File
}

export interface FeedbackRequest {
  artworkId: string
  focus: 'composition' | 'color' | 'emotional' | 'technical' | 'general'
}

// Navigation Types
export type TabType = 'upload' | 'detect' | 'feedback' | 'community'
