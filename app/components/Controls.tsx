// components/Controls.tsx - Make sure this is correct
'use client'

import { Play, Pause, SkipBack, SkipForward } from 'lucide-react'
import { TimelineSlider } from './TimelineSlider' // Correct import
import { VolumeSlider } from './VolumeSlider'

export default function Controls({
  isPlaying,
  onPlayPause,
  currentTime,
  duration,
  onSeekStart,
  onSeekChange,
  onSeekEnd,
  volume,
  onVolumeChange,
  seeking,
  seekTime
}: any) {
  return (
    <div className="space-y-8 text-white p-4 bg-gray-900/50 backdrop-blur-sm rounded-2xl">
      {/* This should render the TimelineSlider */}
      <TimelineSlider
        currentTime={currentTime}
        duration={duration}
        seeking={seeking}
        seekTime={seekTime}
        onSeekStart={onSeekStart}
        onSeekChange={onSeekChange}
        onSeekEnd={onSeekEnd}
        isPlaying={isPlaying}
      />

      {/* Rest of your controls... */}
      <div className="flex items-center justify-center gap-8">
        <button className="text-gray-400 hover:text-white p-3 rounded-full hover:bg-gray-800 transition-all duration-200 hover:scale-110">
          <SkipBack size={28} />
        </button>
        <button
          onClick={onPlayPause}
          className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-full hover:scale-110 transition-all duration-200 shadow-2xl hover:shadow-purple-500/30 active:scale-105"
        >
          {isPlaying ? <Pause size={40} className="text-white" /> : <Play size={40} className="text-white ml-1" />}
        </button>
        <button className="text-gray-400 hover:text-white p-3 rounded-full hover:bg-gray-800 transition-all duration-200 hover:scale-110">
          <SkipForward size={28} />
        </button>
      </div>

      <VolumeSlider volume={volume} onVolumeChange={onVolumeChange} />
    </div>
  )
}