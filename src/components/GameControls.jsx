import TeamCard from "./TeamCard";

export default function GameControls({ addPoints, teamNames, editName, editingTeam, setEditingTeam }){
  return (
    <div className="w-full min-w-0 flex items-center gap-3 justify-center mt-3">
      <TeamCard
        teamName={teamNames.team1Name}
        teamID={1}
        addPoints={addPoints}
        editName={editName}
        editingTeam={editingTeam}
        setEditingTeam={setEditingTeam}
      />
      <TeamCard
        teamName={teamNames.team2Name}
        teamID={2}
        addPoints={addPoints}
        editName={editName}
        editingTeam={editingTeam}
        setEditingTeam={setEditingTeam}
      />
    </div>
  );
}