import data from './CollegeBasketballTeams.json'
import './App.css'

const teams = data.teams;

//Welcome Heading
function Welcome() {
  return (<h1>Welcome to March Madness information board</h1>);
}

//Team Card
function TeamCard({school, mascot, location}: {school: string; mascot: string; location: string}) {
  
  return(
    <>
      <h2>{school}</h2>
      <p>Mascot: {mascot}</p>
      <p>Location: {location}</p>
    </>
  )
}

//Map out the teams
function TeamList() 
{
  return (
     <>
    {
      teams.map(
      (singleteam, index) => 
      <TeamCard 
      key = {index}
      school={singleteam.school} 
      mascot={singleteam.name} 
      location={`${singleteam.city}, ${singleteam.state}`}/>
    )
    }
    
    </>
  );
}




function App() {
  return (
    <>
      <Welcome />
      <TeamList />
    </>
  )
}

export default App