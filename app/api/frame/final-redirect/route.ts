import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app'

  // Return a frame that redirects to the main app
  const finalRedirectFrame = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${baseUrl}/api/frame/image" />
        <meta property="fc:frame:button:1:action" content="link" />
        <meta property="fc:frame:button:1" content="Open ArtGuard AI" />
        <meta property="fc:frame:button:1:target" content="${baseUrl}" />
      </head>
      <body>
        <h1>ArtGuard AI</h1>
        <p>Opening the full application...</p>
      </body>
    </html>
  `

  return new NextResponse(finalRedirectFrame, {
    headers: { 'Content-Type': 'text/html' },
  })
}
