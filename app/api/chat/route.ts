import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { message, apiKey } = await request.json()

    // TODO: Connect to your Python backend
    // For now, returning a mock response
    const backendUrl = process.env.BACKEND_API_URL || 'http://localhost:8000'
    
    const response = await fetch(`${backendUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        api_key: apiKey,
      }),
    })

    if (!response.ok) {
      throw new Error('Backend request failed')
    }

    const data = await response.json()

    return NextResponse.json({
      response: data.response,
    })
  } catch (error) {
    console.error('Chat API error:', error)
    
    // Fallback response when backend is not available
    return NextResponse.json({
      response: "I'm your AI coding mentor! I'll help you understand coding concepts with real-world examples. (Note: Connect the Python backend to enable full AI responses)",
    })
  }
}
