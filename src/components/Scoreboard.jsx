export default function Scoreboard({points, resetScore, newGame}) {
  return (
    <div className="scoreboard-container grid grid-cols-[1fr_auto_1fr] items-center gap-2 w-full my-3 py-1.5">
      <button 
        className="font-semibold h-11 w-full rounded-xl px-2 text-sm text-white/80 bg-gray-700 font-sans whitespace-nowrap active:bg-gray-700/60 transition"
        onClick={newGame}
      >
        New Game
      </button>
      <div className="font-bold h-12 min-w-24 flex justify-center items-center max-w-max rounded-xl px-3 text-3xl text-white/80 bg-gray-700 font-sans">
        <span>{points.team1}</span> - <span>{points.team2}</span>
      </div>
      <button
        className="font-semibold h-11 w-full rounded-xl px-2 text-sm text-white/80 bg-gray-700 font-sans whitespace-nowrap active:bg-gray-700/60 transition"
        onClick={resetScore}
      >
        Reset
      </button>
    </div>
  );
}
