// components/TimelineSlider.tsx - FIXED VERSION
'use client'

import { useState, useRef, useEffect } from 'react'

interface TimelineSliderProps {
  currentTime: number
  duration: number
  seeking: boolean
  seekTime: number
  onSeekStart: () => void
  onSeekChange: (time: number) => void
  onSeekEnd: () => void
  isPlaying: boolean
}

export function TimelineSlider({ 
  currentTime, 
  duration, 
  seeking, 
  seekTime, 
  onSeekStart, 
  onSeekChange, 
  onSeekEnd,
  isPlaying 
}: TimelineSliderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [dragTime, setDragTime] = useState(currentTime)
  const containerRef = useRef<HTMLDivElement>(null)
  const isSeekingRef = useRef(false)

  // When we start dragging, capture the current time
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    console.log('Mouse down - starting drag')
    setIsDragging(true)
    isSeekingRef.current = true
    onSeekStart()
    
    // Set initial drag position
    updateTimeFromMouse(e.clientX)
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return
    
    e.preventDefault()
    updateTimeFromMouse(e.clientX)
  }

  const handleMouseUp = () => {
    if (isDragging) {
      console.log('Mouse up - ending drag at:', dragTime)
      setIsDragging(false)
      isSeekingRef.current = false
      onSeekEnd()
    }
  }

  const updateTimeFromMouse = (clientX: number) => {
    if (!containerRef.current || duration <= 0) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const percentage = x / rect.width
    const newTime = percentage * duration
    
    console.log('Drag update:', { x, percentage, newTime })
    
    setDragTime(newTime)
    onSeekChange(newTime)
  }

  // Handle mouse events
  useEffect(() => {
    if (isDragging) {
      console.log('Adding global mouse listeners')
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.addEventListener('mouseleave', handleMouseUp)
      
      return () => {
        console.log('Removing global mouse listeners')
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
        document.removeEventListener('mouseleave', handleMouseUp)
      }
    }
  }, [isDragging])

  // Also handle touch events for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    console.log('Touch start - starting drag')
    setIsDragging(true)
    isSeekingRef.current = true
    onSeekStart()
    
    if (e.touches[0]) {
      updateTimeFromMouse(e.touches[0].clientX)
    }
  }

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return
    
    e.preventDefault()
    if (e.touches[0]) {
      updateTimeFromMouse(e.touches[0].clientX)
    }
  }

  const handleTouchEnd = () => {
    if (isDragging) {
      console.log('Touch end - ending drag at:', dragTime)
      setIsDragging(false)
      isSeekingRef.current = false
      onSeekEnd()
    }
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('touchmove', handleTouchMove, { passive: false })
      document.addEventListener('touchend', handleTouchEnd)
      
      return () => {
        document.removeEventListener('touchmove', handleTouchMove)
        document.removeEventListener('touchend', handleTouchEnd)
      }
    }
  }, [isDragging])

  // Calculate which time to display
  const displayTime = isDragging ? dragTime : (seeking ? seekTime : currentTime)
  const progress = duration > 0 ? (displayTime / duration) * 100 : 0

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-4">
      {/* Time display */}
      <div className="flex justify-between text-sm text-gray-300 px-1">
        <span>{formatTime(displayTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      {/* Slider container */}
      <div className="relative py-6">
        <div className="relative h-12">
          {/* Background track */}
          <div className="absolute top-1/2 left-0 w-full h-3 bg-gray-800 rounded-full -translate-y-1/2 overflow-hidden">
            {/* Progress bar - shows where we are */}
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
            
            {/* Buffer/background behind progress */}
            <div className="absolute top-0 left-0 w-full h-full bg-gray-700/30" />
          </div>
          
          {/* Draggable thumb */}
          <div 
            ref={containerRef}
            className="absolute top-1/2 left-0 w-full h-12 -translate-y-1/2 cursor-pointer"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            {/* Thumb positioned over the track */}
            <div 
              className={`
                absolute top-1/2 
                w-10 h-10
                bg-white 
                rounded-full 
                border-4 
                ${isDragging ? 'border-purple-400' : 'border-purple-500'}
                shadow-2xl 
                ${isDragging ? 'shadow-purple-500/70' : 'shadow-purple-500/50'}
                cursor-grab 
                -translate-y-1/2 
                -translate-x-1/2
                transition-all 
                duration-150
                ${isDragging ? 'scale-125 active:cursor-grabbing' : 'hover:scale-110'}
                z-20
              `}
              style={{ 
                left: `${progress}%`,
              }}
            >
              {/* Inner dot */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className={`w-4 h-4 rounded-full ${isDragging ? 'bg-purple-500' : 'bg-purple-600'}`} />
              </div>
              
              {/* Drag indicator */}
              {isDragging && (
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  Jump to {formatTime(dragTime)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Status indicator */}
      <div className="flex items-center justify-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
          <span className="text-gray-300">
            {isPlaying ? 'Playing' : 'Paused'}
          </span>
        </div>
        <div className="text-gray-500">•</div>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isDragging ? 'bg-purple-500 animate-pulse' : 'bg-gray-500'}`} />
          <span className="text-gray-300">
            {isDragging ? 'Seeking...' : 'Ready'}
          </span>
        </div>
      </div>

      {/* Instructions */}
      <div className="text-center text-xs text-gray-500">
        {isDragging ? 
          "Drag to seek, release to jump" : 
          "Drag the circle or click anywhere on the track"}
      </div>
    </div>
  )
}