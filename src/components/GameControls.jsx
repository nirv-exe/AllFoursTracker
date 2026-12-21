import TeamCard from "./TeamCard";

export default function GameControls({ addPoints, teamNames }){
    return (
      <div className="min-w-full flex items-center gap-3 justify-center mt-3">
        <TeamCard teamName={teamNames.team1Name} teamID={1} addPoints={addPoints}/>
        <TeamCard teamName={teamNames.team2Name} teamID={2} addPoints={addPoints}/>
      </div>
    );
}