// Lista de películas para actuar
const movies = [
  "Titanic",
  "Avatar",
  "The Matrix",
  "Inception",
  "Gladiator",
  "Interstellar",
  "Shrek",
  "Toy Story",
  "Jurassic Park",
  "Harry Potter y la Piedra Filosofal",
  "The Dark Knight",
  "Frozen",
  "Avengers: Endgame",
  "Spider-Man",
  "El Rey León",
  "Forrest Gump",
  "Pulp Fiction",
  "El Señor de los Anillos",
  "Star Wars",
  "Back to the Future",
  "Indiana Jones",
  "Home Alone",
  "The Godfather",
  "Schindler's List",
  "E.T.",
  "Jaws",
  "Rocky",
  "Terminator",
  "Die Hard",
  "Grease",
  "Dirty Dancing",
  "Pretty Woman",
  "Moulin Rouge",
  "Chicago",
  "La La Land",
  "Coco",
  "Up",
  "WALL-E",
  "Finding Nemo",
  "Monsters, Inc.",
];

// Devuelve una película aleatoria que no esté en la lista de usadas
function getRandomMovie(usedMovies = []) {
  const available = movies.filter((m) => !usedMovies.includes(m));
  if (available.length === 0) return movies[Math.floor(Math.random() * movies.length)];
  return available[Math.floor(Math.random() * available.length)];
}

module.exports = { movies, getRandomMovie };
