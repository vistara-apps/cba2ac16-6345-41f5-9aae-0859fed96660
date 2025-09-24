import { NextResponse } from 'next/server'

export async function GET() {
  // For now, return a simple SVG. In production, you'd generate dynamic images
  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#f0f9ff;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#e0f2fe;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <circle cx="200" cy="200" r="80" fill="#2563eb"/>
      <path d="M160 180 L200 140 L240 180 L200 220 Z" fill="white"/>
      <text x="400" y="200" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="#1e293b">
        ArtGuard AI
      </text>
      <text x="400" y="260" font-family="Arial, sans-serif" font-size="24" fill="#64748b">
        Protect your art, enhance your creativity
      </text>
      <text x="400" y="320" font-family="Arial, sans-serif" font-size="18" fill="#64748b">
        AI-powered infringement detection &amp; artistic feedback
      </text>
      <circle cx="600" cy="400" r="40" fill="#f59e0b"/>
      <path d="M580 390 Q600 370 620 390 Q600 410 580 390" fill="#2563eb"/>
      <circle cx="800" cy="450" r="35" fill="#ef4444"/>
      <rect x="775" y="435" width="50" height="30" fill="#2563eb"/>
    </svg>
  `

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=300',
    },
  })
}

