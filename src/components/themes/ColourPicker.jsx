import { useState } from "react";

const backIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    height="16px"
    width="16px"
    fill="#e3e3e3"
  >
    <path d="M7.83,13l5.6,5.6L12,20L4,12l8-8l1.43,1.4L7.83,11H20v2H7.83Z" />
  </svg>
);

import "../../styles/colourPicker.css";

export default function ColourPicker() {
  const [colorFormat, setColorFormat] = useState("hex");
  return (
    <div className="fixed inset-0 z-50 bg-gray-800 text-white flex flex-col px-4 py-6 gap-6">
      <header className="shrink-0">
        <div className="head grid grid-cols-[1fr_auto_1fr] place-items-center">
          <button
            className="p-3 rounded-md active:bg-white/20 transition justify-self-start"
            aria-label="Back"
          >
            {backIcon}
          </button>
          <h1 className="font-bold text-xl text-center">Team 1 Colour</h1>
          <button className="text-xs text-white/60 justify-self-end active:text-white active:bg-white/20 px-4 py-3 rounded-lg">
            Cancel
          </button>
        </div>
      </header>

      <main className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-4">
        {/* Saturation Box */}
        <div
          className="saturation-box relative w-full aspect-video rounded-xl shrink-0"
          style={{
            backgroundColor: "#0050FF",
            backgroundImage: `
                linear-gradient(to top, black, transparent),
                linear-gradient(to right, white, transparent)
            `,
          }}
        >
          <span
            className="absolute size-5 rounded-full border-2 border-white shadow-md -translate-x-1/2 -translate-y-1/2"
            style={{ left: "84%", top: "8%" }}
          ></span>
        </div>

        {/* Hue slider */}
        <input
          className="hue-slider focus:border-2 border-white/80 appearance-none w-full h-4 rounded-full shrink-0 cursor-pointer"
          type="range"
          min={0}
          max={360}
          defaultValue={221}
          aria-label="hue"
        />

        {/* Manual Colour Input */}
        <div className="flex flex-col items-center gap-3 w-full shrink-0">
          <span className="swatch flex items-center gap-3 w-full">
            <span
              className="colour-prev size-14 rounded-xl shrink-0 border border-white/20"
              style={{ backgroundColor: "#2563EB" }}
            ></span>
            <span className="flex flex-col">
              <span className="text-white/60 text-xs">Selected colour</span>
              <span className="font-bold">#2563EB</span>
            </span>
          </span>
          <span className="input-selection bg-gray-900 w-full p-1 font-bold flex gap-2 rounded-xl">
            <button
              className={`flex-1 min-w-0 rounded-lg py-2 transition ${colorFormat === "hex" ? "bg-white/20" : ""}`}
              onClick={() => setColorFormat("hex")}
            >
              HEX
            </button>
            <button
              className={`flex-1 min-w-0 rounded-lg py-2 transition ${colorFormat === "rgb" ? "bg-white/20" : ""}`}
              onClick={() => setColorFormat("rgb")}
            >
              RGB
            </button>
          </span>

          {colorFormat === "hex" && (
            <span className="input w-full">
              <input
                type="text"
                className="bg-gray-900 w-full p-4 rounded-xl border border-white/20 text-center outline-none focus:border-white/60 transition-colors font-semibold"
                maxLength={7}
                defaultValue={"#2563EB"}
              />
            </span>
          )}

          {colorFormat === "rgb" && (
            <span className="input flex gap-2 w-full">
              <span className="flex-1 min-w-0 flex flex-col justify-center items-center gap-1">
                <span className="label text-sm text-white/60">R</span>
                <input
                  className="bg-gray-900 w-full min-w-0 p-4 rounded-xl border border-white/20 text-center outline-none focus:border-white/60 transition-colors font-semibold"
                  type="number"
                  min={0}
                  max={255}
                  defaultValue={37}
                />
              </span>
              <span className="flex-1 min-w-0 flex flex-col justify-center items-center gap-1">
                <span className="label text-sm text-white/60">G</span>
                <input
                  className="bg-gray-900 w-full min-w-0 p-4 rounded-xl border border-white/20 text-center outline-none focus:border-white/60 transition-colors font-semibold"
                  type="number"
                  min={0}
                  max={255}
                  defaultValue={99}
                />
              </span>
              <span className="flex-1 min-w-0 flex flex-col justify-center items-center gap-1">
                <span className="label text-sm text-white/60">B</span>
                <input
                  className="bg-gray-900 w-full min-w-0 p-4 rounded-xl border border-white/20 text-center outline-none focus:border-white/60 transition-colors font-semibold"
                  type="number"
                  min={0}
                  max={255}
                  defaultValue={235}
                />
              </span>
            </span>
          )}
        </div>

        {/* Theme Preview */}
        <div className="flex flex-col justify-center items-center w-full p-4 bg-gray-900 border border-gray-700 rounded-xl shrink-0">
          <div className="heading text-[10px] font-semibold text-white/60 uppercase">
            Live Preview
          </div>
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
          </div>
        </div>
      </main>

      <footer className="w-full shrink-0">
        <button className="bg-white text-black/80 w-full rounded-xl py-4 font-semibold">
          Done
        </button>
      </footer>
    </div>
  );
}
