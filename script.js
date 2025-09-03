const API_KEY = "your_api_key_here"; 
const BASE_URL = "https://api.themoviedb.org/3";

// Load Trending Movies
window.onload = () => {
  fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`)
    .then(res => res.json())
    .then(data => displayMovies(data.results));
};

// Display Movies
function displayMovies(movies) {
  const movieGrid = document.getElementById("movieGrid");
  movieGrid.innerHTML = "";

  movies.forEach(movie => {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    movieCard.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500./${movie.poster_path}" alt="${movie.title}">
      <h3>${movie.title}</h3>
    `;

    movieGrid.appendChild(movieCard);
  });
}

// Search Movies
function searchMovie() {
  const query = document.getElementById("searchInput").value;
  if (query) {
    fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`)
      .then(res => res.json())
      .then(data => displayMovies(data.results));
  }
}

/* ---------- AUTH SYSTEM ---------- */
function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}
function openSignup() {
  document.getElementById("signupModal").style.display = "flex";
}
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// Save user signup to localStorage
function signup() {
  const username = document.getElementById("signupUsername").value;
  const password = document.getElementById("signupPassword").value;

  if (username && password) {
    localStorage.setItem("user", JSON.stringify({ username, password }));
    alert("Signup successful! Please login.");
    closeModal("signupModal");
  } else {
    alert("Please fill all fields.");
  }
}

// Login with localStorage
function login() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.username === username && user.password === password) {
    alert("Login successful! Welcome " + username);
    closeModal("loginModal");
  } else {
    alert("Invalid credentials!");
  }
}
