// VisualizerCanvas.tsx
'use client'

import { useRef, useEffect } from 'react'

interface VisualizerCanvasProps {
  audioData: Uint8Array
  isPlaying: boolean
}

export default function VisualizerCanvas({ audioData, isPlaying }: VisualizerCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationIdRef = useRef<number | null>(null)
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    if (!isPlaying || audioData.length === 0) {
      return // Don't draw if not playing or no data
    }
    
    const draw = () => {
      if (!canvas || !ctx) return
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Set visualizer style
      const barWidth = canvas.width / audioData.length
      const centerY = canvas.height / 2
      
      // Draw frequency bars
      for (let i = 0; i < audioData.length; i++) {
        const barHeight = (audioData[i] / 255) * canvas.height * 0.5
        
        // Create gradient
        const gradient = ctx.createLinearGradient(0, centerY - barHeight, 0, centerY + barHeight)
        gradient.addColorStop(0, '#4f46e5') // Indigo
        gradient.addColorStop(0.5, '#8b5cf6') // Violet
        gradient.addColorStop(1, '#ec4899') // Pink
        
        // Draw bar
        ctx.fillStyle = gradient
        ctx.fillRect(
          i * barWidth,
          centerY - barHeight,
          barWidth - 1,
          barHeight * 2
        )
      }
      
      // Continue animation
      animationIdRef.current = requestAnimationFrame(draw)
    }
    
    // Start animation
    draw()
    
    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
    }
  }, [audioData, isPlaying])
  
  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={400}
      className="w-full h-full"
    />
  )
}