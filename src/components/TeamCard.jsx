export default function TeamCard({teamName, teamID}){
    const points = [
        {type: "high", points: 1},
        {type: "low", points: 1},
        {type: "jack", points: 1},
        {type: "game", points: 2},
        {type: "hang-jack", points: 3},
    ]

    return (
      <div
        className={`team-card flex h-max p-4 flex-col rounded-xl gap-4 font-sans max-w-2xs border-2 ${teamID === 1 ? "bg-blue-600/60 border-blue-600" : "bg-red-600/60 border-red-600"}`}
      >
        <div
          className={`team-name-header text-xl text-center font-bold ${teamID === 1 ? "text-blue-200" : "text-red-200"}`}
        >
          {teamName}
        </div>
        <div className="points-buttons grid grid-cols-2 font-medium gap-2.5">
          <button className="col-span-2 bg-white rounded-md py-1 cursor-pointer">
            +1
          </button>
          {points.map(({ type, points }) => {
            return (
              <button
                key={type}
                className={`cursor-pointer capitalize ${type === "hang-jack" ? "col-span-2" : ""} bg-white rounded-md px-2 py-1 `}
              >
                {type}
              </button>
            );
          })}
          <button className="col-span-2 bg-white rounded-md py-1 cursor-pointer">
            -1
          </button>
        </div>
      </div>
    );
}