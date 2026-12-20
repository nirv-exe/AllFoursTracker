let icon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    height="24px"
    width="24px"
    className="fill-mist-200"
  >
    <path d="M11,22q-0.82,0-1.41-0.59T9,20V16H6q-0.82,0-1.41-0.59T4,14V7Q4,5.35 5.18,4.17T8,3H20V14q0,0.82-0.59,1.41T18,16H15v4q0,0.82-0.59,1.41T13,22H11ZM6,10H18V5H17V9H15V5H14V7H12V5H8Q7.18,5 6.59,5.59Q6,6.18 6,7v3Zm0,4H18V12H6v2Zm0,0V12v2Z" />
  </svg>
);


export default function ThemeToggle({ disabled }){
    return (
      <div>
        <button disabled={disabled} aria-label="Customise Theme" className="flex items-center justify-center p-3 rounded-full bg-white/15 hover:bg-white/10 active:bg-white/20">
          {icon}
        </button>
      </div>
    );
}