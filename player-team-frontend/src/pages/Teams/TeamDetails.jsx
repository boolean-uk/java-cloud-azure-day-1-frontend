import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function TeamDetails() {
  const { id } = useParams();
  const [team, setTeam] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:4000/teams/${id}`)
      .then(response => response.json())
      .then(data => setTeam(data))
      .catch(error => console.error('Error fetching player:', error));
  }, [id]);

  if (!team) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>{team.name}</h2>
    </div>
  );
}

export default TeamDetails;
