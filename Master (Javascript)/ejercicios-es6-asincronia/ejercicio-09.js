// Asegúrate de poner este código en tu archivo 'index.js'
{
  const imgEl = document.querySelector('.random-image');

  const getRandomPokemon = async () => {
    // Genera un número aleatorio entre 1 y 151
    const randomId = Math.floor(Math.random() * 151) + 1;
    const url = `https://pokeapi.co/api/v2/pokemon/${randomId}`;

    try {
      const response = await fetch(url);
      const pokemonData = await response.json();
      
      // Buscamos la imagen oficial que se ve con mejor calidad.
      // Si prefieres los sprites clásicos puedes usar: pokemonData.sprites.front_default
      const pokemonImage = pokemonData.sprites.other['official-artwork'].front_default;
      
      // Asignamos la imagen al elemento HTML
      imgEl.src = pokemonImage;
      imgEl.alt = pokemonData.name; // Añadimos el nombre del pokemon como texto alternativo

      console.log(`¡Te ha tocado el Pokémon número ${randomId}: ${pokemonData.name}!`);

    } catch (error) {
      console.error('Error cargando el Pokémon:', error);
    }
  };

  // Ejecutamos la función automáticamente al cargar o recargar la página
  getRandomPokemon();
}