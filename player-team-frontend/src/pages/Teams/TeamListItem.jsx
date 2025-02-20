import { Link, Route, Routes } from "react-router-dom";

function TeamListItem(props) {
  const { team } = props

  return (
    <li className="team">
      <h4>
        {team.name} 
      </h4>
      <div className="team-actions">
        <Link to={`/teams/${team.id}`}>View Team</Link>
      </div>
    </li>
    
  )
}

export default TeamListItem
