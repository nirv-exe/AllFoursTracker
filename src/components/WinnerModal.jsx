import { useState } from "react";
import '../styles/winnerModal.css';

const crown = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className="h-10 w-10 fill-yellow-500"
  >
    <path d="M5,20V18H19v2H5Zm0-3.5L3.73,8.48q-0.05,0-0.11,0.01T3.5,8.5q-0.63,0-1.06-0.44T2,7T2.44,5.94T3.5,5.5T4.56,5.94T5,7Q5,7.18 4.96,7.32T4.88,7.6L8,9l3.13-4.28q-0.27-0.2-0.45-0.52T10.5,3.5q0-0.63 0.44-1.06T12,2t1.06,0.44T13.5,3.5q0,0.38-0.17,0.7T12.88,4.72L16,9l3.13-1.4q-0.05-0.13-0.09-0.27T19,7q0-0.63 0.44-1.06T20.5,5.5t1.06,0.44T22,7T21.56,8.06T20.5,8.5q-0.05,0-0.11-0.01q-0.06-0.01-0.11-0.01L19,16.5H5Zm1.7-2H17.3l0.65-4.18l-2.62,1.15L12,6.9L8.68,11.48L6.05,10.33L6.7,14.5Zm5.3,0Z" />
  </svg>
);

export default function WinnerModal({ winningTeam, team1Score, team2Score, teamNames, resetGame }){
    const [isClosing, setIsClosing] = useState(false);

    function startAnimation(){
        setIsClosing(true)
    }

    function endGame(event){
        if(event.animationName === 'modalFadeOut' && event.target === event.currentTarget){
            resetGame();
        }
    }

    return (
      <div
        className={`modal-outer fixed inset-0 flex justify-center items-center backdrop-blur-xs z-100 p-4 bg-black/20 ${isClosing ? "fade-out" : "fade-in"}`}
        onAnimationEnd={endGame}
      >
        <div
          className={`modal-inner flex flex-col items-center w-full max-w-sm bg-gray-800 text-white rounded-xl p-6 gap-6 border border-gray-600 ${isClosing ? "modal-exit" : "modal-entry"}`}
        >
          <div className="modal-header flex flex-col items-center justify-center gap-2 w-full">
            <span className="icon bg-yellow-500/10 rounded-full p-2 flex justify-center items-center border border-yellow-500">
              {crown}
            </span>
            <h1 className="text-2xl font-semibold wrap-anywhere text-center">
              {winningTeam === 1 ? teamNames.team1Name : teamNames.team2Name}{" "}
              Wins!
            </h1>
          </div>

          <div className="modal-body flex flex-col justify-center items-center gap-2 font-bold w-full">
            <span className="uppercase text-xs text-white/80">Final Score</span>
            <div className="flex justify-center items-center gap-2 w-full">
              <div className="team1Score flex flex-col items-center bg-blue-600/20 px-3 py-4 rounded-xl border border-blue-600 gap-1 flex-1 min-w-0">
                <span className="text-blue-200 text-sm truncate w-full text-center">
                  {teamNames.team1Name}
                </span>
                <span className="text-2xl">{team1Score}</span>
              </div>
              <div className="divider bg-gray-600 w-0.5 h-10 rounded-lg"></div>
              <div className="team2Score flex flex-col items-center bg-red-600/20 px-3 py-4 rounded-xl border border-red-600 gap-1 flex-1 min-w-0">
                <span className="text-red-200 text-sm truncate w-full text-center">
                  {teamNames.team2Name}
                </span>
                <span className="text-2xl">{team2Score}</span>
              </div>
            </div>
          </div>

          <div className="modal-footer w-full h-full">
            <button
              className="bg-gray-600 w-full h-full py-3 rounded-xl active:bg-gray-500 transition"
              onClick={startAnimation}
              disabled={isClosing}
            >
              <span className="font-bold">Play Again</span>
            </button>
          </div>
        </div>
      </div>
    );
}