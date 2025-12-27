import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { apiKey } = await request.json()

    // TODO: Save to your database
    // For now, just validate and return success
    
    if (!apiKey || apiKey.trim().length < 20) {
      return NextResponse.json(
        { error: 'Invalid API key' },
        { status: 400 }
      )
    }

    // In production, save to database associated with user ID
    const backendUrl = process.env.BACKEND_API_URL || 'http://localhost:8000'
    
    const response = await fetch(`${backendUrl}/api/user/api-key`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ api_key: apiKey }),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('API key save error:', error)
    return NextResponse.json(
      { error: 'Failed to save API key' },
      { status: 500 }
    )
  }
}
