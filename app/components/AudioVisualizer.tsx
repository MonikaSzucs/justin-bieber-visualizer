'use client'

import { useEffect, useRef, useState } from 'react'
import VisualizerCanvas from './VisualizerCanvas'

interface AudioVisualizerProps {
  audioRef: React.RefObject<HTMLAudioElement | null>
  isPlaying: boolean
  currentTime?: number
  onTimeUpdate?: (time: number) => void
  onDurationChange?: (duration: number) => void
}

export default function AudioVisualizer({ audioRef, isPlaying }: AudioVisualizerProps) {
  const analyserRef = useRef<AnalyserNode | null>(null)
  const dataArrayRef = useRef<Uint8Array | null>(null)
  const animationIdRef = useRef<number | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const [audioData, setAudioData] = useState<Uint8Array>(new Uint8Array(64))

  // Initialize AudioContext and Analyser
  useEffect(() => {
    if (!audioRef.current) return

    const audio = audioRef.current

    const initAudioContext = () => {
      if (audioContextRef.current) return

      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 128
      analyser.smoothingTimeConstant = 0.85

      const source = ctx.createMediaElementSource(audio)
      source.connect(analyser)
      analyser.connect(ctx.destination)

      audioContextRef.current = ctx
      analyserRef.current = analyser
      const dataArray = new Uint8Array(analyser.frequencyBinCount)
      dataArrayRef.current = dataArray
      setAudioData(dataArray)
    }

    if (isPlaying) {
      initAudioContext()
      audioContextRef.current?.resume()
    }

    const handlePlay = () => {
      audioContextRef.current?.resume()
      if (!audioContextRef.current) initAudioContext()
    }

    audio.addEventListener('play', handlePlay)
    return () => {
      audio.removeEventListener('play', handlePlay)
    }
  }, [audioRef, isPlaying])

  // Animation loop
  useEffect(() => {
    const tick = () => {
      if (!analyserRef.current || !dataArrayRef.current) return
      
      // Create a new array to store the data
      const frequencyData = new Uint8Array(analyserRef.current.frequencyBinCount)
      analyserRef.current.getByteFrequencyData(frequencyData)
      
      // Update both ref and state
      dataArrayRef.current = frequencyData
      setAudioData(frequencyData)
      
      animationIdRef.current = requestAnimationFrame(tick)
    }

    if (isPlaying && analyserRef.current) {
      tick()
    } else {
      // Reset to empty/zero data when not playing
      const length = dataArrayRef.current?.length || 64
      const emptyArray = new Uint8Array(length)
      setAudioData(emptyArray)
    }

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
    }
  }, [isPlaying])

  return (
  <div className="relative w-full h-[400px] bg-black rounded-3xl overflow-hidden"> {/* Change height here */}
      <VisualizerCanvas audioData={audioData} isPlaying={isPlaying} />
    </div>
  )
}