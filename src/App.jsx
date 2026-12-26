import './App.css'
import { useState, useEffect } from 'react'

//Component Imports
import GameControls from './components/GameControls'
import Scoreboard from './components/Scoreboard'
import Header from './components/Header'
import Settings from './components/settings/Settings'
import WinnerModal from './components/WinnerModal'
import ThemeMenu from './components/themes/ThemeMenu'

//Library Imports
import confetti from 'canvas-confetti'

function App() {
  const [points, setPoints] = useState({
    team1: 0,
    team2: 0
  })

  const [teamName, setTeamName] = useState({
    team1Name: "Team 1",
    team2Name: "Team 2"
  })

  const [editingTeam, setEditingTeam] = useState(null);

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

  function resetScore(){
    setPoints({
      team1: 0,
      team2: 0
    });
  }

  function newGame(){
    resetScore();
    setEditingTeam(null);
    setTeamName({
      team1Name: "Team 1",
      team2Name: "Team 2",
    });
  }

  function editTeamName(teamNo, newName){
    const team = `team${teamNo}Name`;

    setTeamName(prev => ({
      ...prev,
      [team]: newName
    }));
  }

  let winner = null; // Stores the winning team's ID
  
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
    <>
      <ThemeMenu/>
      {winner && <WinnerModal winningTeam={winner} team1Score={points.team1} team2Score={points.team2} teamNames={teamName} resetGame={resetScore}/>}      
      <div className="bg-gray-800 min-w-dvw min-h-dvh px-4 flex flex-col items-center" inert={winner !== null}>
        <Header/>
        <Scoreboard points={points} resetScore={resetScore} newGame={newGame}/>
        <GameControls addPoints={addPoints} teamNames={teamName} editName={editTeamName} editingTeam={editingTeam} setEditingTeam={setEditingTeam}/>
        <Settings/>
      </div>
    </>
  )
}

export default App
