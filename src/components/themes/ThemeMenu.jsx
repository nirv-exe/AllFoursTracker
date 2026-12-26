import ThemePreview from "./ThemePreview";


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

const rightArrow = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    height="24px"
    width="24px"
    fill="#e3e3e3"
  >
    <path d="M12.6,12L8,7.4L9.4,6l6,6l-6,6L8,16.6L12.6,12Z" />
  </svg>
);

export default function ThemeMenu() {
  return (
    <div className="theme-menu-container fixed inset-0 z-50 bg-gray-800 text-white flex flex-col px-4 py-6 gap-6">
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

      <div className="main border border-dotted border-white/60 flex-1 min-h-0 text-white/80 flex flex-col justify-center items-center">
        <ThemePreview/>
      </div>

      <div className="footer flex items-center justify-center gap-2">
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
