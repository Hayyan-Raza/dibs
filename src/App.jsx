import { useState } from 'react'
import Navbar from './Components/Navbar'
import Feed from './Components/Feed'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Feed/>
      {/* <CreatePostModal/> */}
    </>
  )
}

export default App
