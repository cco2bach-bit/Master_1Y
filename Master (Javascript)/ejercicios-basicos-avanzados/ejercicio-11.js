const mixedElements = [6, 1, "Marvel", 1, "hamburguesa", "10", "Prometeo", 8, "Hola mundo"];

function averageWord(list) {
  let sum = 0;

  for (let i = 0; i < list.length; i++) {
    // Si es un número, sumamos su valor
    if (typeof list[i] === "number") {
      sum += list[i];
    } 
    // Si es un string (texto), sumamos su longitud
    else if (typeof list[i] === "string") {
      sum += list[i].length;
    }
  }

  // Calculamos y devolvemos el promedio (la suma dividida entre la cantidad de elementos)
  return sum / list.length;
}

console.log("El promedio mezclado es:", averageWord(mixedElements)); 
// Devolverá: 4.6666...