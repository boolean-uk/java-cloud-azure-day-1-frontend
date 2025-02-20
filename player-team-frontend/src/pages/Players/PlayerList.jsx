import PlayerListItem from "./PlayerListItem"

function PlayerList(props) {
    const { players } = props
  
    return (
      <ul>
        {players.map((player, index) => (
          <PlayerListItem key={index} player={player} />
        ))}
      </ul>
    )
  }
  
  export default PlayerList