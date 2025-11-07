import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-6xl font-bold text-white mb-4">
          React + Vite + Tailwind
        </h1>
        <p className="text-xl text-gray-400 mb-12">
          A modern starter pack powered by Bun
        </p>
        
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={() => setCount((count) => count - 1)}
            className="bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 border border-gray-700"
          >
            −
          </button>
          <span className="text-6xl font-light text-white min-w-[120px]">
            {count}
          </span>
          <button
            onClick={() => setCount((count) => count + 1)}
            className="bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 border border-gray-700"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
