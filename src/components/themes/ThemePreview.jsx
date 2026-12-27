export default function ThemePreview() {
  return (
    <div className="flex flex-col justify-center items-center w-full p-4 bg-gray-900 border border-gray-700 rounded-xl">
      <div className="heading text-[10px] font-semibold text-white/60 uppercase">
        Live Preview
      </div>
      <div className="score-display text-xl font-bold">0 - 0</div>
      <div className="team-containers flex w-full gap-2 pt-2">
        <div className="team-1 bg-blue-600/60 p-2 border border-blue-600 flex-1 min-w-0 rounded-lg flex flex-col justify-center items-center gap-2">
          <span className="team-name text-blue-200 text-sm font-semibold">
            Team 1
          </span>
          <div className="controls grid grid-cols-2 w-full gap-1">
            <span className="col-span-2 text-xs font-semibold p-1 bg-white/80 text-black text-center rounded-md">
              +1
            </span>
            <span className="text-xs font-semibold p-1 bg-white/80 text-black text-center rounded-md">
              High
            </span>
            <span className="text-xs font-semibold p-1 bg-white/80 text-black text-center rounded-md">
              Low
            </span>
          </div>
        </div>
        <div className="team-2 bg-red-600/60 border p-2 border-red-600 flex-1 min-w-0 rounded-lg flex flex-col justify-center items-center gap-2">
          <span className="team-name text-red-200 text-sm font-semibold">Team 2</span>
          <div className="controls grid grid-cols-2 w-full gap-1">
            <span className="col-span-2 text-xs font-semibold p-1 bg-white/80 text-black text-center rounded-md">
              +1
            </span>
            <span className="text-xs font-semibold p-1 bg-white/80 text-black text-center rounded-md">
              High
            </span>
            <span className="text-xs font-semibold p-1 bg-white/80 text-black text-center rounded-md">
              Low
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
