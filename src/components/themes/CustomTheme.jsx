const themeOptions = [
  { type: "Team 1", colour: "#2563EB" },
  { type: "Team 2", colour: "#DC2626" },
  { type: "Background", colour: "#1F2937" },
];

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

export default function CustomTheme() {
  return (
    <ul className="w-full bg-gray-700 p-2 rounded-xl divide-y divide-gray-600">
      {themeOptions.map((theme) => {
        return (
          <li key={theme.type} className="w-full">
            <button className="flex w-full items-center rounded-lg gap-3 p-3 active:bg-gray-600 transition">
              <span
                className={`colour-box size-12 rounded-xl shrink-0`}
                style={{ backgroundColor: theme.colour }}
              ></span>
              <span className="flex flex-col items-start justify-center">
                <span className="text-sm font-semibold">{theme.type}</span>
                <span className="text-xs text-white/50">{theme.colour}</span>
              </span>

              <span className="ml-auto flex items-center justify-center">
                {rightArrow}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
