const mainCharacters = ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"];

function findArrayIndex(array, text) {
  // Utilizo indexOf, que me devuelve la posición numérica exacta de mi elemento
  return array.indexOf(text);
}

function removeItem(array, text) {
  // Primero encuentro en qué posición está mi texto llamando a mi función anterior
  const index = findArrayIndex(array, text);

  // Si indexOf devuelve -1, significa que no lo encontró. Si es diferente a -1, procedo a borrar
  if (index !== -1) {
    // Uso splice indicando: empieza en el índice encontrado y borra 1 elemento
    array.splice(index, 1);
  }

  // Retorno mi array actualizado
  return array;
}

console.log(findArrayIndex(mainCharacters, "Rey")); // Devuelve 4
console.log(removeItem(mainCharacters, "Anakin"));  // Devuelve el array sin Anakin