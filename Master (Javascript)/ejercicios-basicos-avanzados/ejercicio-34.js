const movies34 = [
  { title: 'Inception', duration: 148 },
  { title: 'The Dark Knight', duration: 152 },
  { title: 'Interstellar', duration: 169 },
  { title: 'Dunkirk', duration: 106 },
  { title: 'The Prestige', duration: 130 },
  { title: 'Memento', duration: 113 },
  { title: 'Batman Begins', duration: 140 },
  { title: 'The Dark Knight Rises', duration: 164 },
  { title: 'Tenet', duration: 150 },
  { title: 'Insomnia', duration: 118 }
];

function averageMovieDuration(movies) {
  // Creo mi contador a cero para ir sumando los minutos
  let totalMinutes = 0;

  for (const movie of movies) {
    totalMinutes += movie.duration;
  }

  // Divido mi suma total entre la cantidad de películas que tengo
  return totalMinutes / movies.length;
}

console.log("El promedio es:", averageMovieDuration(movies34));