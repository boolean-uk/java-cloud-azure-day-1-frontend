import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function PlayerDetails() {
  const { id } = useParams();
  const [player, setPlayer] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:4000/players/${id}`)
      .then(response => response.json())
      .then(data => setPlayer(data))
      .catch(error => console.error('Error fetching player:', error));
  }, [id]);

  if (!player) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>{player.firstName} {player.lastName}</h2>
      <p>Team: {player.team ? player.team.name : "No team"}</p>
    </div>
  );
}

export default PlayerDetails;
