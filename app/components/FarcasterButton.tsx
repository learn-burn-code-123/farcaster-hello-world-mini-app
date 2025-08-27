'use client'

import { useState } from 'react'

interface FarcasterButtonProps {
  onConnect: (username: string) => void
}

export function FarcasterButton({ onConnect }: FarcasterButtonProps) {
  const [isConnecting, setIsConnecting] = useState(false)

  const handleConnect = async () => {
    setIsConnecting(true)
    
    // Simulate Farcaster connection process
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // For demo purposes, we'll use a mock username
    // In a real app, this would integrate with Farcaster Auth Kit
    const mockUsername = 'farcaster_user_' + Math.floor(Math.random() * 1000)
    
    setIsConnecting(false)
    onConnect(mockUsername)
  }

  return (
    <button
      onClick={handleConnect}
      disabled={isConnecting}
      className="group relative inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-white bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
    >
      {isConnecting ? (
        <>
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
          Connecting...
        </>
      ) : (
        <>
          <svg
            className="w-6 h-6 mr-2"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          Connect with Farcaster
        </>
      )}
    </button>
  )
}

