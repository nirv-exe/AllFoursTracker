import { useState } from "react";

const checkMark = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    height="24px"
    width="24px"
    fill="white"
    opacity="80%"
  >
    <path d="M10,16.4l-4-4L7.4,11L10,13.6L16.6,7L18,8.4l-8,8Z" />
  </svg>
);

const close = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    height="24px"
    width="24px"
    fill="white"
    opacity="80%"
  >
    <path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z" />
  </svg>
);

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

const editIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    height="12px"
    width="12px"
    fill="currentColor"
  >
    <path d="M5,19H6.43L16.2,9.23L14.78,7.8L5,17.58V19ZM3,21V16.75L16.2,3.57q0.3-0.28 0.66-0.43T17.63,3q0.4,0 0.78,0.15T19.05,3.6L20.43,5q0.3,0.27 0.44,0.65T21,6.4q0,0.4-0.14,0.76T20.43,7.82L7.25,21H3ZM19,6.4L17.6,5L19,6.4ZM15.48,8.52L14.78,7.8L16.2,9.23l-0.72-0.7Z" />
  </svg>
);

export default function TeamCard({teamName, teamID, addPoints, editName, editingTeam, setEditingTeam}){
    const isEditing = editingTeam === teamID;
    const [draftName, setDraftName] = useState("");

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

    function handleNameEdits(){
      if (editingTeam) return;
      setDraftName(teamName)
      setEditingTeam(teamID);
    }

    function confirmName(){
      if (draftName.trim() === ""){return;}

      editName(teamID, draftName.trim());
      setEditingTeam(null);
    }

    function cancelEdit(){
      setEditingTeam(null);
    }

    function handleKeyPress(e){
      if (e.key === "Enter"){
        confirmName();
        e.preventDefault();
      } else if (e.key === "Escape"){
        cancelEdit();
      }
    }

    return (
      <div
        className={`team-card flex flex-1 min-w-0 h-max p-4 flex-col rounded-xl gap-4 font-sans max-w-2xs border-2 ${teamID === 1 ? "bg-blue-600/60 border-blue-600" : "bg-red-600/60 border-red-600"}`}
      >
        {isEditing ? (
          <div className="flex gap-2 flex-col">
            <input
              type="text"
              className={`${teamID === 1 ? "text-blue-200 outline-blue-600" : "text-red-200 outline-red-600"} max-w-full text-center font-semibold py-2 rounded-lg flex-1 min-w-0 focus-visible:outline-2`}
              placeholder="Enter New Name"
              value={draftName}
              autoFocus={true}
              onChange={(event) => {setDraftName(event.target.value)}}
              maxLength={20}
              onKeyDown={handleKeyPress}
              enterKeyHint="done"
            />
            <div className="flex justify-center items-center gap-2">
              <button className="flex-1 h-8 flex justify-center items-center rounded-lg bg-green-600 active:bg-green-600/80 transition shrink-0 disabled:opacity-50"
              onClick={confirmName}
              disabled={draftName.trim() === ""}
              aria-label="Confirm-Name"
              >
                {checkMark}
              </button>
              <button className="flex-1 h-8 flex justify-center items-center rounded-lg bg-red-600 active:bg-red-600/80 transition shrink-0"
              onClick={cancelEdit}
              aria-label="Cancel-Edit"
              >
                {close}
              </button>
            </div>
          </div>
        ) : (
          <button
            className={`team-name-header text-xl disabled:opacity-50 text-center font-bold ${teamID === 1 ? "text-blue-200" : "text-red-200"} flex justify-center items-center gap-1`}
            onClick={() => handleNameEdits()}
            disabled={editingTeam !== null}
          >
            <span className="truncate min-w-0">{teamName}</span>
            <span className="shrink-0">{editIcon}</span>
          </button>
        )}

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