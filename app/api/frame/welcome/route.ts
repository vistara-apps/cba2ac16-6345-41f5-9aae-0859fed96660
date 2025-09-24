import { NextResponse } from 'next/server'

export async function GET() {
  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#ecfdf5;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#d1fae5;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <text x="600" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="#065f46">
        Welcome to ArtGuard AI!
      </text>
      <text x="600" y="150" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#047857">
        Your AI-powered art protection companion
      </text>

      <!-- Upload Icon -->
      <circle cx="300" cy="250" r="60" fill="#2563eb"/>
      <path d="M270 240 L300 210 L330 240 L300 270 Z" fill="white"/>
      <text x="300" y="350" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#1e293b">
        Upload Artwork
      </text>

      <!-- Scan Icon -->
      <circle cx="600" cy="250" r="60" fill="#f59e0b"/>
      <circle cx="600" cy="250" r="30" fill="none" stroke="white" stroke-width="3"/>
      <circle cx="600" cy="250" r="15" fill="white"/>
      <text x="600" y="350" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#1e293b">
        Scan for Infringements
      </text>

      <!-- Feedback Icon -->
      <circle cx="900" cy="250" r="60" fill="#ef4444"/>
      <path d="M880 240 L920 240 L900 260 Z" fill="white"/>
      <text x="900" y="350" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#1e293b">
        Get AI Feedback
      </text>

      <text x="600" y="450" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#374151">
        Choose an action to get started with protecting and improving your art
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

