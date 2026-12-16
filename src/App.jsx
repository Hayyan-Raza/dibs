import { useState } from 'react'
import Navbar from './Components/Navbar'
import Feed from './Components/Feed'
import CreatePostModal from './Components/CreatePostModal'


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
