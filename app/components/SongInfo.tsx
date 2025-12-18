// SongInfo.tsx
'use client'

export default function SongInfo() {
  return (
    <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6">
      <div className="flex items-start space-x-4">
        <div>
          <h2 className="text-2xl font-bold mb-2">Love Me To Heaven</h2>
          <p className="text-gray-300 mb-1">Jonas Brothers</p>
          <p className="text-gray-400 text-sm mb-3">Single • Republic Records • 2025</p>
          
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-gray-400">BPM:</span>
              <span className="text-purple-400 font-medium">128</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-gray-400">Key:</span>
              <span className="text-pink-400 font-medium">E Major</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-gray-400">Duration:</span>
              <span className="text-blue-400 font-medium">3:27</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-800">
        <h3 className="font-semibold mb-2">Visualizer Features</h3>
        <ul className="space-y-1 text-sm text-gray-300">
          <li className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-purple-500"></div>
            <span>Real-time frequency analysis</span>
          </li>
          <li className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-pink-500"></div>
            <span>Beat-synced animations</span>
          </li>
          <li className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span>Smooth bar transitions</span>
          </li>
        </ul>
      </div>
    </div>
  )
}