export default function ThemePreview(){
    return (
      <div className="flex flex-col justify-center items-center">
        <div className="heading">Live Preview</div>
        <div className="score-display">0 - 0</div>
        <div className="team-containers flex">
          <div className="team-1">
            <span className="team-name">Team 1</span>
            <div className="controls">
              <span>+1</span>
              <div>
                <span>High</span>
                <span>Low</span>
              </div>
            </div>
          </div>
          <div className="team-2">
            <span className="team-name">Team 2</span>
            <div className="controls">
              <span>+1</span>
              <div>
                <span>High</span>
                <span>Low</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}