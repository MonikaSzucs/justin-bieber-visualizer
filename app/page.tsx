// app/page.tsx - UPDATED VERSION
'use client'

import { useState, useRef, useEffect } from 'react'
import AudioVisualizer from './components/AudioVisualizer'
import Controls from './components/Controls'
import SongInfo from './components/SongInfo'

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7) // Default to 70%
  const [seeking, setSeeking] = useState(false)
  const [seekTime, setSeekTime] = useState(0)
  const [audioError, setAudioError] = useState<string | null>(null)

  const audioRef = useRef<HTMLAudioElement>(null)

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    if (!seeking) {
      setCurrentTime(e.currentTarget.currentTime)
    }
  }

  const togglePlayPause = async () => {
    if (!audioRef.current) {
      console.error('Audio element not found')
      return
    }

    try {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        await audioRef.current.play()
        setIsPlaying(true)
      }
    } catch (err) {
      console.error('Playback error:', err)
      setAudioError('Failed to play audio')
    }
  }

  const handleSeekStart = () => {
    setSeeking(true)
  }

  const handleSeekChange = (value: number) => {
    setSeekTime(value)
  }

  const handleSeekEnd = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = seekTime
      setCurrentTime(seekTime)
    }
    setSeeking(false)
  }

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  // Debug logging
  useEffect(() => {
    console.log('Audio state:', {
      isPlaying,
      currentTime,
      duration,
      volume,
      seeking,
      seekTime
    })
  }, [isPlaying, currentTime, duration, volume, seeking, seekTime])

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
            I Can&apos;t Be Myself
          </h1>
          <p className="text-xl text-gray-300">Jonas Brothers</p>
          
          {audioError && (
            <div className="mt-4 p-3 bg-red-900/50 border border-red-700 rounded-lg max-w-md mx-auto">
              <p className="text-red-300">{audioError}</p>
              <p className="text-sm text-red-400 mt-1">
                Check if the audio file exists at: <code>/public/audio/i-cant-be-myself.mp3</code>
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex items-center justify-center">
            <AudioVisualizer
              audioRef={audioRef}
              isPlaying={isPlaying}
              currentTime={currentTime}
              onTimeUpdate={setCurrentTime}
              onDurationChange={setDuration}
            />          
          </div>

          <div className="space-y-6">
            <SongInfo />
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6">
              <Controls
                isPlaying={isPlaying}
                onPlayPause={togglePlayPause}
                currentTime={currentTime}
                duration={duration}
                onSeekStart={handleSeekStart}
                onSeekChange={handleSeekChange}
                onSeekEnd={handleSeekEnd}
                volume={volume}
                onVolumeChange={setVolume}
                seeking={seeking}
                seekTime={seekTime}
              />
            </div>
            
            {/* Debug panel */}
            <div className="bg-gray-900/70 p-4 rounded-lg text-sm">
              <h3 className="font-semibold mb-2 text-gray-300">Debug Info</h3>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-400">Duration:</span>
                  <span className={duration > 0 ? 'text-green-400' : 'text-red-400'}>
                    {duration > 0 ? `${duration.toFixed(1)}s` : 'Not loaded'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Current Time:</span>
                  <span className="text-blue-400">{currentTime.toFixed(1)}s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Audio Element:</span>
                  <span className={audioRef.current ? 'text-green-400' : 'text-red-400'}>
                    {audioRef.current ? 'Found' : 'Not found'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src="/audio/love-me-to-heaven.mp3"
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={(e) => {
          console.log('Audio metadata loaded, duration:', e.currentTarget.duration)
          setDuration(e.currentTarget.duration)
        }}
        onError={(e) => {
          console.error('Audio error:', e.currentTarget.error)
          setAudioError(`Audio load error: ${e.currentTarget.error?.message || 'Unknown error'}`)
        }}
        onEnded={() => setIsPlaying(false)}
      />
      
      {/* Fallback if audio doesn't load */}
      {duration === 0 && (
        <div className="fixed bottom-4 right-4 bg-yellow-900/80 p-4 rounded-lg border border-yellow-700 max-w-sm">
          <h4 className="font-semibold text-yellow-200 mb-1">Audio Not Loading?</h4>
          <p className="text-sm text-yellow-300 mb-2">
            Make sure you have an MP3 file at:
          </p>
          <code className="block bg-black/50 p-2 rounded text-xs text-yellow-100 mb-2">
            /public/audio/i-cant-be-myself.mp3
          </code>
          <p className="text-xs text-yellow-400">
            Or try a test audio URL instead
          </p>
        </div>
      )}
    </main>
  )
}