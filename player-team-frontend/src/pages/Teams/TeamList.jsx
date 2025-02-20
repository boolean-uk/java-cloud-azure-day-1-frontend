import TeamListItem from "./TeamListItem"

function TeamList(props) {
    const { teams } = props
  
    return (
      <ul>
        {teams.map((team, index) => (
          <TeamListItem key={index} team={team} />
        ))}
      </ul>
    )
  }
  
  export default TeamList