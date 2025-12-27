'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [apiKey, setApiKey] = useState('')
  const [showApiKey, setShowApiKey] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/')
    }
  }, [status, router])

  const handleSaveApiKey = async () => {
    if (!apiKey.trim()) return
    
    setIsSaving(true)
    try {
      // TODO: Save API key to your backend
      const response = await fetch('/api/user/api-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey })
      })
      
      if (response.ok) {
        alert('API Key saved successfully!')
      }
    } catch (error) {
      console.error('Error saving API key:', error)
      alert('Failed to save API key')
    } finally {
      setIsSaving(false)
    }
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-pulse">💡</div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    )
  }

  // Mock learning history
  const learningHistory = [
    { topic: 'What is a variable?', date: '2 hours ago' },
    { topic: 'Explain loops with examples', date: '1 day ago' },
    { topic: 'What are functions?', date: '3 days ago' },
    { topic: 'Understanding arrays', date: '1 week ago' },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push('/chat')}
            className="flex items-center gap-2 hover:bg-gray-50 px-3 py-2 rounded-xl transition-all"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm font-medium text-gray-700">Back to Chat</span>
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-md">
              <span className="text-xl">💡</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Profile</h1>
          </div>
          
          <div className="w-24"></div>
        </div>
      </nav>

      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          
          {/* Profile Card */}
          <div className="card">
            <div className="flex items-center gap-6">
              {session?.user?.image && (
                <Image
                  src={session.user.image}
                  alt="Profile Picture"
                  width={80}
                  height={80}
                  className="rounded-full border-4 border-primary-100"
                />
              )}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-800">
                  {session?.user?.name}
                </h2>
                <p className="text-gray-500 mt-1">{session?.user?.email}</p>
                <div className="mt-3 flex gap-3">
                  <span className="inline-flex items-center gap-1 text-sm bg-primary-50 text-primary-700 px-3 py-1 rounded-full">
                    <span>🎓</span> Learning Journey
                  </span>
                </div>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="btn-secondary text-sm"
              >
                Sign Out
              </button>
            </div>
          </div>

          {/* API Key Section */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              🔑 Your Google Gemini API Key
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              To use CodeMentor, you need to provide your own Google Gemini API key. 
              This ensures your conversations are private and use your own quota.
            </p>
            
            <div className="space-y-3">
              <div className="relative">
                <input
                  type={showApiKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter your Gemini API key"
                  className="input-field pr-24"
                />
                <button
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-primary-600 hover:text-primary-700 px-3 py-1"
                >
                  {showApiKey ? 'Hide' : 'Show'}
                </button>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={handleSaveApiKey}
                  disabled={!apiKey.trim() || isSaving}
                  className="btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSaving ? 'Saving...' : 'Save API Key'}
                </button>
                <a
                  href="https://makersuite.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm inline-flex items-center gap-2"
                >
                  Get API Key
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Learning History */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              📚 Recent Learning History
            </h3>
            
            <div className="space-y-3">
              {learningHistory.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between p-3 rounded-xl hover:bg-gray-50 transition-all border border-gray-100"
                >
                  <div className="flex-1">
                    <p className="text-gray-800 font-medium">{item.topic}</p>
                    <p className="text-sm text-gray-500 mt-1">{item.date}</p>
                  </div>
                  <button className="text-primary-500 hover:text-primary-600 text-sm font-medium">
                    Review
                  </button>
                </div>
              ))}
            </div>

            {learningHistory.length === 0 && (
              <div className="text-center py-8 text-gray-400">
                <p className="text-4xl mb-3">📖</p>
                <p>No learning history yet</p>
                <p className="text-sm mt-1">Start chatting to build your learning journey!</p>
              </div>
            )}
          </div>

          {/* Stats Card */}
          <div className="grid grid-cols-3 gap-4">
            <div className="card text-center">
              <p className="text-3xl font-bold text-primary-600">12</p>
              <p className="text-sm text-gray-500 mt-1">Topics Learned</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-accent-400">5</p>
              <p className="text-sm text-gray-500 mt-1">Days Streak</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-success">89%</p>
              <p className="text-sm text-gray-500 mt-1">Quiz Score</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
