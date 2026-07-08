const actors = [
  { name: 'Leonardo DiCaprio', born: 1974 },
  { name: 'Tom Hanks', born: 1956 },
  { name: 'Meryl Streep', born: 1949 },
  { name: 'Brad Pitt', born: 1963 },
  { name: 'Johnny Depp', born: 1963 },
  { name: 'Scarlett Johansson', born: 1984 },
  { name: 'Jennifer Lawrence', born: 1990 },
  { name: 'Denzel Washington', born: 1954 },
  { name: 'Morgan Freeman', born: 1937 },
  { name: 'Cate Blanchett', born: 1969 }
];

function calculateActorsAges(actors) {
  // Utilizo el objeto Date de JavaScript para extraer mi año actual automáticamente
  const currentYear = new Date().getFullYear();
  // Creo mi nuevo array para guardar los resultados
  let actorsWithAge = [];

  for (const actor of actors) {
    // Calculo la edad y meto un nuevo objeto en mi array
    actorsWithAge.push({
      name: actor.name,
      age: currentYear - actor.born
    });
  }

  return actorsWithAge;
}

console.log(calculateActorsAges(actors));