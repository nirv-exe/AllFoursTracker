import './App.css'
import { useState, useEffect } from 'react'

//Component Imports
import GameControls from './components/GameControls'
import Scoreboard from './components/Scoreboard'
import Header from './components/Header'
import Settings from './components/settings/Settings'

//Library Imports
import confetti from 'canvas-confetti'

function App() {
  const [points, setPoints] = useState({
    team1: 0,
    team2: 0
  })

  function addPoints(teamNo, pointAmt){
    const team = `team${teamNo}`;

    setPoints(prev => {
      const newScore = Math.max(0, Math.min(14, prev[team] + pointAmt));
      return{
        ...prev,
        [team]: newScore
      };
    });
  }

  let winner = null;
  
  if (points["team1"] === 14) {
    winner = 1;
  } else if (points["team2"] === 14) {
    winner = 2;
  }

  useEffect(()=>{
    if (!winner) return;

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
      zIndex: 1000,
      disableForReducedMotion: true,
    })

  },[winner]);

  return (
    <div className="bg-gray-800 min-w-dvw min-h-dvh px-4 flex flex-col items-center">
      <Header/>
      <Scoreboard points={points}/>
      <GameControls addPoints={addPoints}/>

      <Settings/>
    </div>
  )
}

export default App
