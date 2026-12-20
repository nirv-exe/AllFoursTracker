import { useRef, useState } from "react"

export default function GamePoints({ disabled }){
    const [points, setPoints] = useState(1);
    const lastTap = useRef(null);

    function handleTap(event){
        if (event.detail === 0){
            setPoints(prev => prev === 1 ? 2 : 1);
            lastTap.current = null;
            return;
        }

        const now = performance.now();

        if(lastTap.current != null && now - lastTap.current < 400){
            setPoints(prev => prev === 1 ? 2 : 1);
            lastTap.current = null;
        } else {
            lastTap.current = now; 
        }
    }

    return (
      <button
        disabled={disabled}
        onClick={handleTap}
        className="bg-white/15 rounded-full flex px-6 py-3 text-mist-200 gap-2 active:bg-white/20 hover:bg-white/10 transition touch-manipulation"
      >
        <span>Game: </span>

        <div className="h-6 overflow-hidden" aria-hidden="true">
          <div
            className={`flex flex-col font-bold  transition-transform duration-300 ease-in-out motion-reduce:transition-none
                                ${
                                  points === 1
                                    ? "translate-y-0"
                                    : "-translate-y-6"
                                }`}
          >
            <span className="h-6 leading-6">1</span>
            <span className="h-6 leading-6">2</span>
          </div>
        </div>
      </button>
    );
}