// Asegúrate de poner este código en tu archivo 'index.js'
{
  const url = 'https://thronesapi.com/api/v2/Characters';
  const selectEl = document.getElementById('character-list');
  const imgEl = document.querySelector('.character-image');
  let charactersData = []; // Guardaremos los personajes aquí para usarlos después

  // Función para obtener los personajes
  const getCharacters = async () => {
    try {
      const response = await fetch(url);
      charactersData = await response.json();
      
      // Rellenamos el select con los nombres
      charactersData.forEach(character => {
        const option = document.createElement('option');
        option.value = character.id; // Usamos el ID como valor
        option.textContent = character.fullName;
        selectEl.appendChild(option);
      });

      // Mostramos la imagen del primer personaje por defecto (opcional)
      if (charactersData.length > 0) {
        imgEl.src = charactersData[0].imageUrl;
      }

    } catch (error) {
      console.error('Error cargando los personajes:', error);
    }
  };

  // Evento para cuando el usuario cambia la selección
  selectEl.addEventListener('change', (event) => {
    const selectedId = parseInt(event.target.value);
    // Buscamos el personaje seleccionado dentro de nuestros datos guardados
    const characterSelected = charactersData.find(char => char.id === selectedId);
    
    if (characterSelected) {
      imgEl.src = characterSelected.imageUrl;
    }
  });

  // Ejecutamos la función al cargar el script
  getCharacters();
}