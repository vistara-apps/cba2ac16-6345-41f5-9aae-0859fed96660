import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#f0f9ff;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#e0f2fe;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <circle cx="600" cy="200" r="80" fill="#2563eb"/>
      <path d="M560 180 L600 140 L640 180 L600 220 Z" fill="white"/>
      <text x="600" y="320" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#1e293b">
        Upload Your Artwork
      </text>
      <text x="600" y="360" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#64748b">
        Share your creative work with the ArtGuard AI community
      </text>
      <text x="600" y="400" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#64748b">
        Get AI-powered feedback and protection for your art
      </text>
      <text x="600" y="500" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#374151">
        Click "Open Full App" to upload and manage your artwork
      </text>
    </svg>
  `

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=300',
    },
  })
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const tags = formData.get('tags') as string

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // In a real implementation, you would:
    // 1. Upload the file to cloud storage (AWS S3, Cloudinary, etc.)
    // 2. Save metadata to database
    // 3. Process the image for AI analysis

    // For now, we'll simulate this with a mock response
    const artworkId = `artwork-${Date.now()}`
    const uploadUrl = `https://example.com/uploads/${artworkId}.jpg`

    const artwork = {
      artworkId,
      ownerId: 'current-user', // Would get from auth
      uploadUrl,
      title: title || 'Untitled Artwork',
      description: description || '',
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      createdAt: new Date(),
    }

    return NextResponse.json({
      success: true,
      artwork,
      message: 'Artwork uploaded successfully'
    })

  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
