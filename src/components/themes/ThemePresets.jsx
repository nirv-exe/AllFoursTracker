import { useState } from "react";

const presetColours = [
  {
    name: "Classic",
    team1: "#2563EB",
    team2: "#DC2626",
    background: "#1F2937",
  },
  {
    name: "Ocean",
    team1: "#0891B2",
    team2: "#0D9488",
    background: "#102A43",
  },
  {
    name: "Royal",
    team1: "#8056C4",
    team2: "#D4A84E",
    background: "#261F35",
  },
  {
    name: "Graphite",
    team1: "#4A5C6A",
    team2: "#CCD0CF",
    background: "#06141B",
  },
  {
    name: "Midnight",
    team1: "#5483B3",
    team2: "#C1E8FF",
    background: "#021024",
  },
  {
    name: "Velvet",
    team1: "#522B5B",
    team2: "#DFB6B2",
    background: "#190019",
  },
];

const checkMark = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    height="16px"
    width="16px"
    fill="#000000"
  >
    <path d="M10,16.4l-4-4L7.4,11L10,13.6L16.6,7L18,8.4l-8,8Z" />
  </svg>
);

export default function ThemePresets() {
  const [activeTheme, setActiveTheme] = useState("Classic");
  return (
    <div className="grid grid-cols-2 w-full gap-3">
      {presetColours.map((preset) => {
        return (
          <button
            key={preset.name}
            className={`bg-white/20 transition rounded-lg p-2 flex border-2  flex-col gap-2 ${activeTheme === preset.name ? "border-white" : "border-transparent"}`}
            onClick={() => {
              setActiveTheme(preset.name);
            }}
            type="button"
            aria-pressed={activeTheme === preset.name}
          >
            <div
              className="preview w-full flex flex-col justify-center items-center rounded-lg p-2 gap-1"
              style={{ backgroundColor: preset.background }}
            >
              <span className="score-board w-full text-center text-sm">
                0 - 0
              </span>
              <span className="teams flex w-full gap-2">
                <span
                  className="team1 grid grid-cols-2 flex-1 min-w-0 gap-1 p-2 rounded-md"
                  style={{ backgroundColor: preset.team1 }}
                >
                  <span className="long-btn col-span-2 bg-white/60 block h-3 rounded-sm"></span>
                  <span className="short-btn bg-white/60 h-2 rounded-sm"></span>
                  <span className="short-btn bg-white/60 h-2 rounded-sm"></span>
                </span>
                <span
                  className="team2 grid grid-cols-2 flex-1 min-w-0 gap-1 p-2 rounded-md"
                  style={{ backgroundColor: preset.team2 }}
                >
                  <span className="long-btn col-span-2 bg-white/60 block h-3 rounded-sm"></span>
                  <span className="short-btn bg-white/60 h-2 rounded-sm"></span>
                  <span className="short-btn bg-white/60 h-2 rounded-sm"></span>
                </span>
              </span>
            </div>
            <span className="footer flex justify-between items-center">
              <span className="text-sm font-semibold">{preset.name}</span>
              {activeTheme === preset.name && (
                <span
                  className="bg-white flex items-center justify-center rounded-full h-max">
                  {checkMark}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
