'use client'

import { useEffect, useState } from 'react'

interface MessageDisplayProps {
  message: string
}

export function MessageDisplay({ message }: MessageDisplayProps) {
  const [displayedMessage, setDisplayedMessage] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    setDisplayedMessage('')
    setCurrentIndex(0)
  }, [message])

  useEffect(() => {
    if (currentIndex < message.length) {
      const timer = setTimeout(() => {
        setDisplayedMessage(prev => prev + message[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [currentIndex, message])

  return (
    <div className="glass-effect rounded-2xl p-8 text-center">
      <h3 className="text-xl font-semibold text-white/90 mb-4">
        Current Message
      </h3>
      <div className="min-h-[4rem] flex items-center justify-center">
        <p className="text-2xl font-medium text-white leading-relaxed">
          {displayedMessage}
          <span className="animate-pulse">|</span>
        </p>
      </div>
      <div className="mt-4 text-sm text-white/60">
        Message updates in real-time as you interact with the app
      </div>
    </div>
  )
}

