import { useState } from 'react'
import { UserDashboard } from './components/UserDashboard/UserDashboard'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-root">
      <h1>CD Collection</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      {/* Render dashboard so the page shows immediately */}
      <UserDashboard />
    </div>
  )
}

export default App
