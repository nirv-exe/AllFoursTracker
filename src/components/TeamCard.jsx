const undoIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    height="16px"
    width="16px"
    fill="#000000"
  >
    <path d="M7,19V17h7.1q1.57,0 2.74-1T18,13.5T16.84,11T14.1,10H7.8l2.6,2.6L9,14L4,9L9,4l1.4,1.4L7.8,8h6.3q2.43,0 4.16,1.57T20,13.5t-1.74,3.93Q16.53,19 14.1,19H7Z" />
  </svg>
);

export default function TeamCard({teamName, teamID, addPoints}){
    const points = [
        {type: "high", points: 1},
        {type: "low", points: 1},
        {type: "jack", points: 1},
        {type: "game", points: 2},
        {type: "hang-jack", points: 3},
    ]

    const kick_points = [
      { type: "ace", points: 1 },
      { type: "6", points: 2 },
      { type: "jack", points: 3 },
    ];

    return (
      <div
        className={`team-card flex w-full h-max p-4 flex-col rounded-xl gap-4 font-sans max-w-2xs border-2 ${teamID === 1 ? "bg-blue-600/60 border-blue-600" : "bg-red-600/60 border-red-600"}`}
      >
        <div
          className={`team-name-header text-xl text-center font-bold ${teamID === 1 ? "text-blue-200" : "text-red-200"}`}
        >
          {teamName}
        </div>
        <div className="points-buttons grid grid-cols-2 font-semibold gap-2.5 text-sm">
          <button
            className="col-span-2 bg-white/80 rounded-md py-2 cursor-pointer active:bg-white/60 transition"
            onClick={() => addPoints(teamID, 1)}
          >
            +1
          </button>
          {points.map(({ type, points }) => {
            return (
              <button
                key={type}
                className={`cursor-pointer capitalize transition ${type === "hang-jack" ? "col-span-2" : ""} bg-white/80 active:bg-white/60 rounded-md p-2 text-center`}
                onClick={() => addPoints(teamID, points)}
              >
                {type}
              </button>
            );
          })}
          <div className="col-span-2 flex w-full gap-2">
            <button
              className="transition bg-white/80 rounded-md py-2 cursor-pointer active:bg-white/60 w-[65%]"
              onClick={() => addPoints(teamID, -1)}
            >
              -1
            </button>

            <button className="transition bg-white/80 rounded-md py-2 cursor-pointer active:bg-white/60 flex-1 flex justify-center items-center">
              {undoIcon}
            </button>
          </div>
          <div
            className={`divider col-span-2 w-full h-0.5 ${teamID === 1 ? "bg-blue-600" : "bg-red-600"}`}
          ></div>

          <div className="kick_buttons col-span-2 flex flex-col gap-2.5">
            {kick_points.map(({ type, points }) => {
              return (
                <button
                  key={type}
                  className={`cursor-pointer capitalize transition bg-white/80 rounded-md p-2 text-center active:bg-white/60`}
                  onClick={() => addPoints(teamID, points)}
                >
                  {`kick ${type}`}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
}