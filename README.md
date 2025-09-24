# ArtGuard AI

**Protect your art, enhance your creativity** - A comprehensive Base Mini App for artists featuring AI-powered infringement detection, artistic feedback, and community collaboration.

## 🚀 Features

### AI Infringement Detector
- **Web Scanning**: Automatically scan the internet for unauthorized use of your artwork
- **Visual Similarity Detection**: Advanced AI algorithms identify potential copyright infringements
- **Real-time Alerts**: Get notified when your work is found online
- **Takedown Assistance**: Streamlined process for reporting and removing infringing content

### AI Artistic Feedback
- **Composition Analysis**: Get insights on balance, focal points, and visual hierarchy
- **Color Theory Critique**: Professional feedback on color harmony and saturation
- **Emotional Impact Assessment**: Understand how your work resonates with viewers
- **Technical Skill Evaluation**: Detailed analysis of brushwork, perspective, and execution

### Community Hub
- **Artist Network**: Connect with fellow creators in a supportive environment
- **Work Sharing**: Share your artwork and get constructive feedback from peers
- **Collaborative Projects**: Find collaborators for joint creative endeavors
- **Community Takedown Flagging**: Crowdsourced infringement reporting system

## 🛠️ Technical Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Platform**: Base Mini App (Farcaster Frame)
- **Database**: Prisma with PostgreSQL
- **AI Integration**: Custom AI models for image analysis and feedback generation
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL database
- Farcaster account (for frame testing)

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/cba2ac16-6345-41f5-9aae-0859fed96660.git
   cd artguard-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Fill in your environment variables:
   ```env
   NEXT_PUBLIC_BASE_URL=your-deployment-url
   DATABASE_URL=your-postgresql-connection-string
   NEXT_PUBLIC_FARCASTER_CLIENT_ID=your-farcaster-client-id
   OPENAI_API_KEY=your-openai-api-key
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 🎨 Design System

### Colors
- **Primary**: `hsl(222, 88%, 50%)` - Professional blue
- **Accent**: `hsl(36, 90%, 50%)` - Warm amber
- **Background**: `hsl(210, 36%, 96%)` - Soft blue-gray
- **Surface**: `hsl(0, 0%, 100%)` - Pure white
- **Text**: `hsl(210, 29%, 27%)` - Dark blue-gray
- **Muted**: `hsl(210, 40%, 66%)` - Medium gray

### Typography
- **Display**: 3xl font-bold for headings
- **Heading**: 2xl font-semibold for section titles
- **Body**: base font-normal for content
- **Caption**: sm font-medium for metadata

### Components
- `AppShell`: Main application container
- `ArtworkCard`: Display artwork with actions
- `AIResponse`: Show AI feedback or infringement alerts
- `CommunityPost`: Social media style post component
- `PrimaryButton`: Main call-to-action button
- `InputForm`: Form inputs with validation

## 🔧 API Endpoints

### Frame API
- `GET /api/frame` - Initial frame display
- `POST /api/frame` - Handle frame interactions
- `GET /api/frame/image` - Main frame image
- `GET /api/frame/welcome` - Welcome frame image
- `GET /api/frame/learn-more` - Information frame image

### Data Models

#### User
```typescript
{
  userId: string
  farcasterId: string
  profileUrl?: string
  subscriptionTier: 'free' | 'pro' | 'premium'
  createdAt: Date
}
```

#### Artwork
```typescript
{
  artworkId: string
  ownerId: string
  uploadUrl: string
  title: string
  description?: string
  tags: string[]
  createdAt: Date
}
```

#### Scan
```typescript
{
  scanId: string
  artworkId: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  result?: ScanResult
}
```

## 📱 User Flows

### 1. Onboarding & Artwork Upload
1. User opens the Farcaster Frame
2. Connects Farcaster identity
3. Uploads artwork with title and description
4. Adds relevant tags
5. Artwork is saved to user's profile

### 2. AI Infringement Scan
1. User selects uploaded artwork
2. Initiates AI scan
3. System processes web search for similar images
4. Results displayed with confidence scores
5. User can take action on found infringements

### 3. AI Artistic Feedback
1. User selects artwork for feedback
2. Chooses feedback focus (composition, color, etc.)
3. AI analyzes the artwork
4. Personalized feedback is generated
5. User can save or request different types of feedback

### 4. Community Interaction
1. User browses community posts
2. Can like, comment, and share artwork
3. Flag potential infringements
4. Participate in discussions

## 💰 Business Model

### Subscription Tiers
- **Free**: Limited scans/month, basic feedback
- **Pro**: $10/month - Advanced features, more scans
- **Premium**: $25/month - Unlimited scans, priority support

### Revenue Streams
- Monthly subscriptions
- Pay-per-scan options
- Premium community features
- API access for enterprise users

## 🔒 Security & Privacy

- Secure image storage with access controls
- User data encryption
- AI processing respects copyright and privacy
- Community moderation system
- Transparent data usage policies

## 🚀 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Database Setup
1. Use a PostgreSQL provider (e.g., Neon, Supabase)
2. Run Prisma migrations
3. Set up connection pooling for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email support@artguard.ai or join our Discord community.

## 🙏 Acknowledgments

- Built with Next.js and deployed on Vercel
- AI powered by OpenAI and custom models
- Farcaster Frame integration
- Base network for blockchain features

