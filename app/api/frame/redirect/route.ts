import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app'

  // Create a redirect frame that opens the full app
  const redirectFrame = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${baseUrl}/api/frame/image" />
        <meta property="fc:frame:button:1" content="Open ArtGuard AI" />
        <meta property="fc:frame:post_url" content="${baseUrl}/api/frame/final-redirect" />
      </head>
      <body>
        <h1>ArtGuard AI</h1>
        <p>Click below to open the full ArtGuard AI application</p>
      </body>
    </html>
  `

  return new NextResponse(redirectFrame, {
    headers: { 'Content-Type': 'text/html' },
  })
}

export async function GET() {
  // Direct access should redirect to main app
  return NextResponse.redirect(process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app')
}
