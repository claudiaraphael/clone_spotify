import { useState } from 'react'
import { UserDashboard } from './components/UserDashboard/UserDashboard'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      {count && <UserDashboard />}
    </div>
    </>
    )
}
export default App
