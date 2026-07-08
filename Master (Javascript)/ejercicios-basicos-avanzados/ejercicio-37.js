const movies37 = [
  { title: "Bracula: Condemor II", duration: 192, categories: ["comedia", "aventura"] },
  { title: "Spider-Man: No Way Home", duration: 122, categories: ["aventura", "acción"] },
  { title: "The Voices", duration: 223, categories: ["comedia", "thriller"] },
  { title: "Shrek", duration: 111, categories: ["comedia", "aventura", "animación"] }
];

// Preparo mi array limpio donde meteré mis categorías
let categorias = [];

for (const movie of movies37) {
  for (const category of movie.categories) {
    // Si mi array de categorías NO incluye esta categoría actual, la añado
    if (!categorias.includes(category)) {
      categorias.push(category);
    }
  }
}

console.log(categorias);