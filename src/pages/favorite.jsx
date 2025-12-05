import { useSelector } from "react-redux";
import Navbar from "../components/navbar";
import { useEffect, useState } from "react";
import { useContext } from "react";
import { PrivateRoutes } from "../routes/privateRoutes";
import "./home.css"



export function Favorite(){



let { user } = useContext(PrivateRoutes);
    
    let [favMatches, setFavMatches] = useState({});
    let [loading,setLoading] = useState(true);


    async function fetchfav(){

        try{

            
            let res = await fetch(`https://project-1-728e4-default-rtdb.firebaseio.com/users/${user?.id - 1}.json`);
            
            let data = await res.json();

            console.log(data)
            
            
            setFavMatches(data.favMatch || {});
        }catch(e){
            console.log("Error" , e);
        }finally {
    setLoading(false);
  }
}
     

  useEffect(() => {
  if (!user || !user.id) {
    setLoading(false); 
    return ;
  }

  fetchfav();
}, [user]);



    let fav = Object.entries(favMatches).filter(([key, item])=>item &&item.match);

    return (
        <>
        <Navbar/>
        
        
        
        <div className="container mt-5">
  

      {loading && <h4>Loading...</h4>}

      {!loading && fav.length === 0 && (
      <h2 style={{color:"white" , textAlign:"center" , marginTop:"150px"}}>No favorite matches yet!</h2>
)}


      {!loading &&
  fav.map(([key, item]) => {
    let match = item.match;

    return (
      <div key={key} className="card match-card p-3 mb-3 shadow-sm">

        {/* Title & Round */}
        <div className="text-center">
          <div className="match-title h2">{match.competition}</div>
          <h3 className="match-round">{match.round}</h3>
        </div>

        {/* Teams Section */}
        <div className="d-flex justify-content-center mt-3">
          {/* Team 1 */}
          <div className="text-center fs-4 w-33">
            <p><b>Team 1:</b> {match.team1}</p>
            <p className="fw-bold">{match.team1goals}</p>
          </div>

          {/* VS */}
          <div className="text-center fs-4 w-33">
            <h1>VS</h1>
          </div>

          {/* Team 2 */}
          <div className="text-center fs-4 w-33">
            <p><b>Team 2:</b> {match.team2}</p>
            <p className="fw-bold">{match.team2goals}</p>
          </div>
        </div>

        {/* Year */}
        <div className="text-center mt-2">
          <p><b>Year:</b> {match.year}</p>
        </div>
      </div>
    );
  })}

    </div>

        </>
    )
}