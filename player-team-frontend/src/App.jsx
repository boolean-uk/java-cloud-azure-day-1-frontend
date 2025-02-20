import PlayerList from "./pages/Players/PlayerList";
import PlayerDetails from "./pages/Players/PlayerDetails";
import TeamDetails from "./pages/Teams/TeamDetails";
import { Link, Route, Routes} from "react-router-dom";
import './App.css'
import { useEffect, useState } from "react";
import TeamList from "./pages/Teams/TeamList";

function App() {
  const [players, setPlayers] = useState([])
  const [teams, setTeams] = useState([])
  
  useEffect(() => {
    fetch("http://localhost:4000/players")
        .then(response => response.json())
        .then(data => setPlayers(data))  
        .catch(error => console.error('Error fetching data:', error));
  }, []); 

  useEffect(() => {
    fetch("http://localhost:4000/teams")
        .then(response => response.json())
        .then(data => setTeams(data))  
        .catch(error => console.error('Error fetching data:', error));
  }, []); 

  return (
    <>
      <header>
        <h1>Teams and Players</h1>
        <nav>
          <ul>
            <li>
            <Link to="/players">Players</Link>
            </li>
            <li>
            <Link to="/teams">Teams</Link>
            </li>
          </ul>
        </nav>
      </header>
      <Routes>

        <Route path="/players" element={<PlayerList players={players} />}/>

        <Route path="/players/:id" element={<PlayerDetails />} />

        <Route path="/teams" element={<TeamList teams={teams} />}/>

        <Route path="/teams/:id" element={<TeamDetails />} />


      </Routes>

    </>
  )
}

export default App
