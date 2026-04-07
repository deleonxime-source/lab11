import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import SumComponent from './components/SumComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center p-8">

      {/* Logo Row */}
      <div className="flex gap-8 mb-8">
        <a href="https://vite.dev" target="_blank">
          <img 
            src={viteLogo} 
            className="h-20 hover:drop-shadow-lg transition" 
            alt="Vite logo" 
          />
        </a>
        <a href="https://react.dev" target="_blank">
          <img 
            src={reactLogo} 
            className="h-20 hover:drop-shadow-lg transition" 
            alt="React logo" 
          />
        </a>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-blue-700 mb-6">
        Vite + React + TypeScript
      </h1>

      {/* Counter Card */}
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md text-center mb-8 border border-blue-100">
        <button 
          onClick={() => setCount((count) => count + 1)}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          count is {count}
        </button>

        <p className="text-gray-600 mt-4">
          Edit <code className="bg-blue-100 px-1 rounded">src/App.tsx</code> and save to test HMR
        </p>
      </div>

      {/* Info Text */}
      <p className="text-blue-600 mb-6 font-medium">
        Click on the Vite and React logos to learn more
      </p>

      {/* Sum Component */}
      <SumComponent />

      {/* Example Tailwind Input */}
      <input 
        className="p-2 border border-blue-300 rounded-lg mt-6 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        placeholder="Example Tailwind input"
      />
    </div>
  )
}

export default App;
