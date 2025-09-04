import { useSolarSystem } from "../lib/stores/useSolarSystem";

export default function Controls() {
  const { 
    isPlaying, 
    animationSpeed, 
    setIsPlaying, 
    setAnimationSpeed,
    resetView
  } = useSolarSystem();

  return (
    <div className="absolute bottom-4 left-4 bg-gray-800/90 backdrop-blur-sm border border-gray-600 rounded-lg p-4">
      <div className="flex items-center space-x-4">
        {/* Play/Pause */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
          {isPlaying ? "⏸️" : "▶️"}
        </button>

        {/* Speed Control */}
        <div className="flex items-center space-x-2">
          <span className="text-gray-300 text-sm">Speed:</span>
          <div className="flex space-x-1">
            {[0.5, 1, 2, 4].map(speed => (
              <button
                key={speed}
                onClick={() => setAnimationSpeed(speed)}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  animationSpeed === speed
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>
        </div>

        {/* Reset View */}
        <button
          onClick={resetView}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Reset View
        </button>
      </div>

      {/* Instructions */}
      <div className="mt-3 text-xs text-gray-400">
        Click planets for info • Drag to rotate • Scroll to zoom
      </div>
    </div>
  );
}
