  let AllMovies = [];

export function getAllMovies(setFunction) {
console.log("setFunction:", setFunction);
  const xhr = new XMLHttpRequest();
  xhr.addEventListener('load', () => {
    AllMovies = JSON.parse(xhr.response)
    .map(
      movie => new MovieClass(movie)
    );
    console.log(AllMovies);
    setFunction(AllMovies);
  });
xhr.open('GET', 'https://jsonfakery.com/movies/random/200');
xhr.send();
}


class MovieClass {
  constructor(movie) {
    this.image = movie.poster_path || movie.backdrop_path;
    this.id = movie.movie_id;
    this.title = movie.original_title;
    this.original = movie.original_language;
    this.date = movie.release_date;
    this.voteAverage = movie.vote_average;
    this.voteCount = movie.vote_count;
    this.popularity = movie.popularity;
    this.casts = movie.casts
  }
}

