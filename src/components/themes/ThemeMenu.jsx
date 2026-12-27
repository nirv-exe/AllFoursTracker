//Library Imports
import { useState } from "react";
//Component Imports
import ThemePreview from "./ThemePreview";
import CustomTheme from "./CustomTheme";
import ThemePresets from "./ThemePresets";
import ColourPicker from "./ColourPicker";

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

export default function ThemeMenu() {
  const [selectedTab, setSelectedTab] = useState("custom");
  return (
    <div className="theme-menu-container fixed inset-0 z-50 bg-gray-800 text-white flex flex-col px-4 py-6 gap-6">
      <ColourPicker/>
      <div className="head grid grid-cols-[1fr_auto_1fr] place-items-center">
        <button
          className="p-3 rounded-md active:bg-white/20 transition justify-self-start"
          aria-label="Back"
        >
          {backIcon}
        </button>
        <h1 className="font-bold text-xl text-center">Themes</h1>
        <button className="text-xs text-white/60 justify-self-end active:text-white active:bg-white/20 px-4 py-3 rounded-lg">
          Cancel
        </button>
      </div>

      <div className="main text-white/80 flex flex-col flex-1 min-h-0 gap-4 items-center">
        <ThemePreview />
        <div className="tab-bar w-full flex justify-center items-center gap-2 text-sm bg-gray-900 p-1 rounded-xl">
          <button
            className={`flex-1 min-w-0 rounded-lg py-2 font-semibold transition ${selectedTab === "custom" ? "bg-gray-600/80" : ""}`}
            onClick={() => {
              setSelectedTab("custom");
            }}
          >
            Custom
          </button>
          <button
            className={`flex-1 min-w-0 rounded-lg py-2 font-semibold transition ${selectedTab === "presets" ? "bg-gray-600/80" : ""}`}
            onClick={() => {
              setSelectedTab("presets");
            }}
          >
            Presets
          </button>
        </div>

        <div className="w-full flex-1 min-h-0 overflow-y-auto rounded-lg">
          {selectedTab === 'custom' ? <CustomTheme/> : <ThemePresets/>} 
        </div>
      </div>

      <div className="footer flex items-center justify-center gap-2 shrink-0">
        <button className="flex flex-1 justify-center items-center py-4 active:bg-white/20 rounded-lg transition">
          Reset defaults
        </button>
        <button className="flex flex-1 justify-center items-center bg-white rounded-xl text-black py-4 active:bg-white/80 transition">
          Apply theme
        </button>
      </div>
    </div>
  );
}
