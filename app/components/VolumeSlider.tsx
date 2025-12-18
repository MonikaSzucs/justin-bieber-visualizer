// components/VolumeSlider.tsx - UPDATED FOR BETTER VISIBILITY
'use client'

import { Volume2 } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

interface VolumeSliderProps {
  volume: number
  onVolumeChange: (v: number) => void
}

export function VolumeSlider({ volume, onVolumeChange }: VolumeSliderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [displayVolume, setDisplayVolume] = useState(volume)
  const containerRef = useRef<HTMLDivElement>(null)

  // Sync with parent volume when not dragging
  useEffect(() => {
    if (!isDragging) {
      setDisplayVolume(volume)
    }
  }, [volume, isDragging])

  const calculateVolume = (clientX: number) => {
    if (!containerRef.current) return displayVolume
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const newVolume = x / rect.width
    return Math.max(0, Math.min(1, newVolume))
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsDragging(true)
    const newVolume = calculateVolume(e.clientX)
    setDisplayVolume(newVolume)
    onVolumeChange(newVolume)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true)
    const newVolume = calculateVolume(e.touches[0].clientX)
    setDisplayVolume(newVolume)
    onVolumeChange(newVolume)
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return
    const newVolume = calculateVolume(e.clientX)
    setDisplayVolume(newVolume)
    onVolumeChange(newVolume)
  }

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return
    e.preventDefault()
    const newVolume = calculateVolume(e.touches[0].clientX)
    setDisplayVolume(newVolume)
    onVolumeChange(newVolume)
  }

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false)
    }
  }

  // Click to set volume without dragging
  const handleClick = (e: React.MouseEvent) => {
    const newVolume = calculateVolume(e.clientX)
    setDisplayVolume(newVolume)
    onVolumeChange(newVolume)
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.addEventListener('touchmove', handleTouchMove, { passive: false })
      document.addEventListener('touchend', handleMouseUp)

      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
        document.removeEventListener('touchmove', handleTouchMove)
        document.removeEventListener('touchend', handleMouseUp)
      }
    }
  }, [isDragging])

  return (
    <div className="flex items-center gap-4">
      <Volume2 size={24} className="text-gray-400" />
      <div 
        ref={containerRef}
        className="flex-1 relative h-10 cursor-pointer select-none group"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onClick={handleClick}
      >
        {/* Background track */}
        <div className="absolute top-1/2 left-0 w-full h-3 -translate-y-1/2 bg-white/20 rounded-full overflow-hidden">
          {/* Volume track - BRIGHTER COLOR */}
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-150"
            style={{ width: `${displayVolume * 100}%` }}
          />
          
          {/* Glow effect */}
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-300 to-pink-300 blur-sm opacity-70 transition-all duration-150"
            style={{ width: `${displayVolume * 100}%` }}
          />
        </div>
        
        {/* Custom thumb - LARGER and MORE VISIBLE */}
        <div 
          className={`
            absolute top-1/2 -translate-y-1/2 
            w-7 h-7 
            bg-white 
            rounded-full 
            border-3 
            border-purple-300 
            shadow-xl 
            shadow-purple-500/60 
            z-20 
            transition-all 
            duration-150
            ${isDragging ? 'scale-125 ring-4 ring-purple-400/30' : 'scale-100'}
            group-hover:scale-110
            group-hover:ring-4
            group-hover:ring-purple-400/20
          `}
          style={{ 
            left: `${displayVolume * 100}%`,
            marginLeft: '-14px',
            transform: `translateY(-50%) ${isDragging ? 'scale(1.25)' : 'scale(1)'}`
          }}
        >
          {/* Inner dot */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-purple-500" />
          </div>
        </div>
      </div>
      <span className="text-sm text-gray-400 w-10 text-right font-medium">
        {Math.round(displayVolume * 100)}%
      </span>
    </div>
  )
}