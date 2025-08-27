'use client'

import { useState } from 'react'
import { FarcasterButton } from './components/FarcasterButton'
import { MessageDisplay } from './components/MessageDisplay'

export default function Home() {
  const [message, setMessage] = useState('Hello, Farcaster! 🚀')
  const [isConnected, setIsConnected] = useState(false)
  const [username, setUsername] = useState('')

  const handleConnect = (user: string) => {
    setIsConnected(true)
    setUsername(user)
    setMessage(`Hello, ${user}! Welcome to Farcaster! 🌟`)
  }

  const handleDisconnect = () => {
    setIsConnected(false)
    setUsername('')
    setMessage('Hello, Farcaster! 🚀')
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-2xl mx-auto">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-white mb-4">
            <span className="farcaster-gradient bg-clip-text text-transparent">
              Farcaster
            </span>
          </h1>
          <h2 className="text-3xl font-semibold text-white/90">
            Hello World Mini-App
          </h2>
          <p className="text-xl text-white/70 max-w-md mx-auto">
            Connect your Farcaster account and experience the future of social media
          </p>
        </div>

        {/* Connection Status */}
        <div className="glass-effect rounded-2xl p-6 space-y-4">
          {isConnected ? (
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-medium">
                  Connected as @{username}
                </span>
              </div>
              <button
                onClick={handleDisconnect}
                className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                <span className="text-gray-400 font-medium">
                  Not connected
                </span>
              </div>
              <FarcasterButton onConnect={handleConnect} />
            </div>
          )}
        </div>

        {/* Message Display */}
        <MessageDisplay message={message} />

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="glass-effect rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">🔐</div>
            <h3 className="font-semibold text-white">Secure</h3>
            <p className="text-sm text-white/70">Built with Web3 security</p>
          </div>
          <div className="glass-effect rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">⚡</div>
            <h3 className="font-semibold text-white">Fast</h3>
            <p className="text-sm text-white/70">Optimized for performance</p>
          </div>
          <div className="glass-effect rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">🌐</div>
            <h3 className="font-semibold text-white">Decentralized</h3>
            <p className="text-sm text-white/70">Powered by Farcaster</p>
          </div>
        </div>
      </div>
    </main>
  )
}

