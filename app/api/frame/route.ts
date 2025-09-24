import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  // Initial frame display
  const frameHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app'}/api/frame/image" />
        <meta property="fc:frame:button:1" content="Get Started" />
        <meta property="fc:frame:button:2" content="Learn More" />
        <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app'}/api/frame" />
      </head>
      <body>
        <h1>ArtGuard AI</h1>
        <p>Protect your art, enhance your creativity</p>
      </body>
    </html>
  `

  return new NextResponse(frameHtml, {
    headers: {
      'Content-Type': 'text/html',
    },
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { untrustedData } = body

    // Extract user data from Farcaster frame
    const { fid, buttonIndex } = untrustedData

    // Handle different button actions
    if (buttonIndex === 1) {
      // "Get Started" button - redirect to main app
      const frameHtml = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta property="fc:frame" content="vNext" />
            <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app'}/api/frame/welcome" />
            <meta property="fc:frame:button:1" content="Upload Artwork" />
            <meta property="fc:frame:button:2" content="Scan for Infringements" />
            <meta property="fc:frame:button:3" content="Get AI Feedback" />
            <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app'}/api/frame/action" />
          </head>
          <body>
            <h1>Welcome to ArtGuard AI!</h1>
            <p>Choose what you'd like to do:</p>
          </body>
        </html>
      `

      return new NextResponse(frameHtml, {
        headers: {
          'Content-Type': 'text/html',
        },
      })
    }

    if (buttonIndex === 2) {
      // "Learn More" button - show information
      const frameHtml = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta property="fc:frame" content="vNext" />
            <meta property="fc:frame:image" content="${process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app'}/api/frame/learn-more" />
            <meta property="fc:frame:button:1" content="Get Started" />
            <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_BASE_URL || 'https://artguard-ai.vercel.app'}/api/frame" />
          </head>
          <body>
            <h1>About ArtGuard AI</h1>
            <p>AI-powered protection and feedback for artists</p>
          </body>
        </html>
      `

      return new NextResponse(frameHtml, {
        headers: {
          'Content-Type': 'text/html',
        },
      })
    }

    // Default response
    return new NextResponse('Invalid action', { status: 400 })
  } catch (error) {
    console.error('Frame API error:', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}

