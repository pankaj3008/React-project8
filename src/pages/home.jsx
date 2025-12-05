import { useEffect, useState } from "react";
import { FaAnglesRight, FaAnglesLeft, FaAngleRight, FaAngleLeft } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import Navbar from "../components/navbar";
import "./Home.css";

export function Home({user}) {
  let [data, setData] = useState([]);
  let [loading, setLoading] = useState(true);
  let [pageNo, setPageNo] = useState(1);
  let [start, setStart] = useState(1);
  let [userFav,setUserFav] = useState({});
  let [fav, setFav] = useState({});
  let [searchText, setSearchText] = useState("");

console.log("User from props:", user);


let filterMatch = data.filter((match) =>{
  return match.team1.toLowerCase().includes(searchText.toLowerCase()) ||
  match.team2.toLowerCase().includes(searchText.toLowerCase()) ||
  match.competition.toLowerCase().includes(searchText.toLowerCase());
}
);



async function addFavorite(i, match) {

  let obj = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        index: i,
        match: match
      }),
    }
  await fetch(`https://project-1-728e4-default-rtdb.firebaseio.com/users/${user.id - 1}/favMatch.json`, obj );
}



async function removeFavorite(firebaseId) {
  await fetch(`https://project-1-728e4-default-rtdb.firebaseio.com/users/${user.id - 1}/favMatch/${firebaseId}.json`,{method: "DELETE"});
}



async function handleFavClick(i,match){
  setFav(prev => ({ ...prev, [i]: !prev[i] }));


  let oldKey = null;

  for(let key in userFav){
    if(userFav[key].index ===i){
      oldKey = key;
      break;
    }
  }

  if(oldKey){
    removeFavorite(oldKey);
  }else{
    addFavorite(i,match);
  }


}




async function fetchFavMatch() {
  try {
    let res = await fetch(
      `https://project-1-728e4-default-rtdb.firebaseio.com/users/${user.id-1}/favMatch.json`
    );
    let json = await res.json();

    let data = Object.values(json);
    setUserFav(json || {});


    if (data) {
      let temp = {};
      data.forEach(item => {
        temp[item.index] = true;  
      });
      setFav(temp);
    }

  } catch (e) {
    console.log(e);
  }
}







  async function fetchMatches(pageNo) {
    try {
      let res = await fetch(
        `https://jsonmock.hackerrank.com/api/football_matches?page=${pageNo}`
      );
      let json = await res.json();
      setData(json.data);
      setLoading(false);
      
    } catch (e) {
      console.log("Error:", e.message);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMatches(pageNo);
    fetchFavMatch();
  }, [pageNo]);

  return (
    <>
      <Navbar onSearch={setSearchText} />

      {loading && <h2 className="text-center mt-4">Loading...</h2>}

      {!loading && (
        <div className="container mt-5">
          <h3 className="text-center mb-4 fw-bold">Football Matches</h3>

          {filterMatch.map((match, i) => (
            <div key={i} className="card match-card p-3 mb-3 shadow-sm">
              <div className="d-flex justify-content-end">
                <button style={{border:"0" , backgroundColor:"rgba(255, 255, 255, 0)"}} 
                // onClick={()=>setFav(fav=="yellow"?"white":"yellow")}
                onClick={() => handleFavClick(i, match)}
                ><FaStar size={30} className="favorite-star"
                filter={fav[i]?"drop-shadow(0 0 6px gold)":"drop-shadow(0 0 6px white)"} color={fav[i] ? "gold":"white"}/></button>
              </div>

              <div className="text-center">
                <div className="match-title h2">{match.competition}</div>
                <h3 className="match-round">{match.round}</h3>
              </div>

              <div className="d-flex justify-content-center mt-3">
                <div className="text-center fs-4 w-33">
                  <p><b>Team 1:</b> {match.team1}</p>
                  <p className="fw-bold">{match.team1goals}</p>
                </div>
                <div className="text-center fs-4 w-33">
                  <h1>VS</h1>
                </div>

                <div className="text-center fs-4 w-33">
                  <p><b>Team 2:</b> {match.team2}</p>
                  <p className="fw-bold">{match.team2goals}</p>
                </div>
              </div>

              <div className="text-center">
                <p><b>Year:</b> {match.year}</p>
              </div>
            </div>
          ))}

        
          <div className="d-flex justify-content-center mt-4 gap-2 pagination-custom mb-5">

            <button
              className="btn btn-outline-secondary"
              onClick={() => start > 1 && setStart(start - 10)}
              disabled={start === 1}
            >
              <FaAnglesLeft />
            </button>

            <button
              className="btn btn-outline-secondary"
              onClick={() =>{
                let newPage = pageNo - 1;


    if (newPage < start ) {
      setStart(start - 10);
    }

    setPageNo(newPage);

              }}
            >
              <FaAngleLeft />
            </button>

            {Array.from({ length: 10 }, (_, i) => start + i)
              .filter((num) => num <= 1159)
              .map((num) => (
                <button
                  key={num}
                  onClick={() => setPageNo(num)}
                  className={`btn ${
                    pageNo === num ? "btn-active" : "btn-outline-secondary"
                  }`}
                >
                  {num}
                </button>
              ))}

            <button
              className="btn btn-outline-secondary"
              onClick={() =>{
                let newPage = pageNo + 1;

    
    if (newPage > start + 9) {
      setStart(start + 10);
    }

    setPageNo(newPage);

              }}
            >
              <FaAngleRight />
            </button>

            <button
              className="btn btn-outline-secondary"
              onClick={() => start + 10 <= 1159 && setStart(start + 10)}
              disabled={start + 10 > 1159}
            >
              <FaAnglesRight />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
