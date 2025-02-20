import { Link, Route, Routes } from "react-router-dom";

function PlayerListItem(props) {
  const { player } = props

  return (
    <li className="player">
      <h4>
        {player.firstName} {player.lastName}
      </h4>
      <div className="player-actions">
        <Link to={`/players/${player.id}`}>View Player</Link>
      </div>
    </li>
    
  )
}

export default PlayerListItem
