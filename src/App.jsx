import { useState } from 'react'
import './App.css'

//Component Imports
import GameControls from './components/GameControls'
import Scoreboard from './components/Scoreboard'
import Header from './components/Header'
import Settings from './components/settings/Settings'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="bg-gray-800 min-w-dvw min-h-dvh px-4 flex flex-col items-center">
      <Header/>
      <Scoreboard/>
      <GameControls/>

      <Settings/>
    </div>
  )
}

export default App
