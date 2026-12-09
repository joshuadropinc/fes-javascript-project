const movieGrid = document.querySelector(".movies-grid");

async function loadMovies(filter) {
  const response = await fetch("https://www.omdbapi.com/?apikey=8b00d343&s=christmas");

  const moviesData = await response.json();

  movies = moviesData.Search;
  console.log(movies);

  if (filter === "a-z") {
   movies.sort((a, b) => a.Title.localeCompare(b.Title));
  }
  else if (filter === "z-a") {
    movies.sort((a, b) => b.Title.localeCompare(a.Title));
  }
  else if (filter === "oldest") {
    movies.sort((a, b) => a.Year - b.Year);
  }
  else if (filter === "newest") {
    movies.sort((a, b) => b.Year - a.Year);
  }

  movieGrid.innerHTML = movies.map((movie) => createMovieCard(movie)).join("");
}

loadMovies();

function filterMovies(event) {
  loadMovies(event.target.value);
  console.log(event.target.value);
}

function createMovieCard(movie) {
    return    `<div class="movie-card">
      <img
        class="movie-card__img"
        src="${movie.Poster}"
        alt=""
      />
      <h2 class="movie-card__title">${movie.Title}</h2>
      <p class="movie-card__year">${movie.Year}</p>
    </div>`;
}