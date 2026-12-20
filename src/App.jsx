import { useState } from 'react'
import Dashboard from './Pages/Dashboard';
import { useModal } from './hooks/useModal';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Dashboard />
    </>
  )
}

export default App