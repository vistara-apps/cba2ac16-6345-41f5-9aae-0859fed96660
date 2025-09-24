import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { untrustedData } = body
    const { buttonIndex } = untrustedData

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app'

    // Handle different actions based on button pressed
    switch (buttonIndex) {
      case 1: // Upload Artwork
        const uploadFrame = `
          <!DOCTYPE html>
          <html>
            <head>
              <meta property="fc:frame" content="vNext" />
              <meta property="fc:frame:image" content="${baseUrl}/api/frame/upload" />
              <meta property="fc:frame:button:1" content="Open Full App" />
              <meta property="fc:frame:post_url" content="${baseUrl}/api/frame/redirect" />
            </head>
            <body>
              <h1>Upload Your Artwork</h1>
              <p>Click below to access the full ArtGuard AI experience</p>
            </body>
          </html>
        `
        return new NextResponse(uploadFrame, {
          headers: { 'Content-Type': 'text/html' },
        })

      case 2: // Scan for Infringements
        const scanFrame = `
          <!DOCTYPE html>
          <html>
            <head>
              <meta property="fc:frame" content="vNext" />
              <meta property="fc:frame:image" content="${baseUrl}/api/frame/scan" />
              <meta property="fc:frame:button:1" content="Open Full App" />
              <meta property="fc:frame:post_url" content="${baseUrl}/api/frame/redirect" />
            </head>
            <body>
              <h1>Scan for Infringements</h1>
              <p>Click below to access the full ArtGuard AI experience</p>
            </body>
          </html>
        `
        return new NextResponse(scanFrame, {
          headers: { 'Content-Type': 'text/html' },
        })

      case 3: // Get AI Feedback
        const feedbackFrame = `
          <!DOCTYPE html>
          <html>
            <head>
              <meta property="fc:frame" content="vNext" />
              <meta property="fc:frame:image" content="${baseUrl}/api/frame/feedback" />
              <meta property="fc:frame:button:1" content="Open Full App" />
              <meta property="fc:frame:post_url" content="${baseUrl}/api/frame/redirect" />
            </head>
            <body>
              <h1>Get AI Feedback</h1>
              <p>Click below to access the full ArtGuard AI experience</p>
            </body>
          </html>
        `
        return new NextResponse(feedbackFrame, {
          headers: { 'Content-Type': 'text/html' },
        })

      default:
        return new NextResponse('Invalid action', { status: 400 })
    }
  } catch (error) {
    console.error('Frame action error:', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}

