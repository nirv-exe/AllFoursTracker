export default function Scoreboard({points}) {
  return(
    <div className="font-bold max-w-max rounded-xl px-8 text-3xl text-white/80 bg-gray-700 font-sans my-3 py-1.5">
        <span>{points.team1}</span> - <span>{points.team2}</span>
    </div>
  )
}
