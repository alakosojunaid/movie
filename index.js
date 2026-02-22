const API_KEY = "ff526650";

async function searchMovies() {
  const query = document.getElementById("searchInput").value;
  const container = document.getElementById("moviesContainer");
  container.innerHTML = "Loading...";

  const response = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
  const data = await response.json();

  container.innerHTML = "";

  if (data.Search) {
    data.Search.forEach(movie => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200"}">
        <div class="card-body">
          <h3>${movie.Title}</h3>
          <p>${movie.Year}</p>
        </div>
      `;

      container.appendChild(card);
    });
  } else {
    container.innerHTML = "No movies found.";
  }
}