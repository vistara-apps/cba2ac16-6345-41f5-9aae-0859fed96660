import { NextResponse } from 'next/server'

export async function GET() {
  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#fef3c7;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#fde68a;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <text x="600" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#92400e">
        About ArtGuard AI
      </text>

      <!-- Feature 1: Infringement Detection -->
      <circle cx="200" cy="150" r="40" fill="#dc2626"/>
      <path d="M180 140 L200 120 L220 140 L200 160 Z" fill="white"/>
      <text x="280" y="140" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#1f2937">
        AI Infringement Detection
      </text>
      <text x="280" y="165" font-family="Arial, sans-serif" font-size="14" fill="#4b5563">
        Scan the web for unauthorized use of your art
      </text>

      <!-- Feature 2: AI Feedback -->
      <circle cx="200" cy="220" r="40" fill="#f59e0b"/>
      <path d="M180 210 L220 210 L200 230 Z" fill="white"/>
      <text x="280" y="210" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#1f2937">
        AI Artistic Feedback
      </text>
      <text x="280" y="235" font-family="Arial, sans-serif" font-size="14" fill="#4b5563">
        Get personalized critiques to improve your work
      </text>

      <!-- Feature 3: Community -->
      <circle cx="200" cy="290" r="40" fill="#2563eb"/>
      <circle cx="200" cy="290" r="20" fill="none" stroke="white" stroke-width="2"/>
      <circle cx="185" cy="275" r="3" fill="white"/>
      <circle cx="215" cy="275" r="3" fill="white"/>
      <path d="M185 295 Q200 305 215 295" stroke="white" stroke-width="2" fill="none"/>
      <text x="280" y="280" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#1f2937">
        Artist Community
      </text>
      <text x="280" y="305" font-family="Arial, sans-serif" font-size="14" fill="#4b5563">
        Connect with fellow creators and share your work
      </text>

      <!-- Feature 4: Protection -->
      <circle cx="200" cy="360" r="40" fill="#16a34a"/>
      <rect x="185" y="345" width="30" height="30" fill="white"/>
      <text x="280" y="350" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#1f2937">
        Copyright Protection
      </text>
      <text x="280" y="375" font-family="Arial, sans-serif" font-size="14" fill="#4b5563">
        Automated monitoring and takedown assistance
      </text>

      <text x="600" y="450" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#6b7280">
        Join thousands of artists protecting their creative work with AI-powered tools
      </text>

      <text x="600" y="480" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#9ca3af">
        Free tier available • Pro and Premium plans for advanced features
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

