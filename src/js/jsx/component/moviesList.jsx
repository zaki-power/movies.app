import React, { useEffect, useState } from "react";
import '../../../css/moviesList.css'
import { getAllMovies } from "../../data/moviesList.js";

function MoviesList(){
  const [moviesList, setMoviesList] = useState([]);
  console.log("setMoviesList:", setMoviesList);
  
useEffect(() => {
  getAllMovies(setMoviesList); 
},[]);

  function RenderMoviesList(movies){
  return movies.map(
      movie => (
      <li key={movie.id} className="movie-inf">
        <img src={movie.image} alt="movie poster" />
        <div className="movie-title-date">
          <div>{movie.title }</div>
          
        </div>
      </li> 
    )
  )

}


  return(
    <div>
      <ul className="movies-list-continuer">
        {RenderMoviesList(moviesList)}
      </ul>
    </div>
  );
}

export default MoviesList;

