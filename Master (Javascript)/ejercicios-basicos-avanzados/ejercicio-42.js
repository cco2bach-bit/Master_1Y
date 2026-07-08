const fantasticFour = ["La antorcha humana", "Mr. Fantástico", "La mujer invisible", "La cosa"];

function swap(array, index1, index2) {
  // Guardo temporalmente el valor de mi primer índice para no perderlo al sobreescribirlo
  let temporal = array[index1];

  // Machaco el primer índice con el valor del segundo
  array[index1] = array[index2];

  // Coloco el valor temporal guardado en el lugar del segundo índice
  array[index2] = temporal;

  // Devuelvo mi array modificado
  return array;
}

// Vamos a intercambiar a Mr. Fantástico (índice 1) con La cosa (índice 3)
console.log(swap(fantasticFour, 1, 3));