import { useState } from 'react'
import './App.css'
//component imports
import './components/TeamCard'
import TeamCard from './components/TeamCard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='flex gap-10 w-dvw h-dvh justify-center items-center bg-gray-800'>
        <TeamCard teamName={"Team 1"} teamID={1}/>
        <TeamCard teamName={"Team 2"} teamID={2}/>
      </div>
    </>
  )
}

export default App
