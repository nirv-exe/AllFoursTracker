import TeamCard from "./TeamCard";

export default function GameControls(){
    return (
      <div className="min-w-full flex items-center gap-3 justify-center mt-3">
        <TeamCard teamName={"Team 1"} teamID={1} />
        <TeamCard teamName={"Team 2"} teamID={2} />
      </div>
    );
}