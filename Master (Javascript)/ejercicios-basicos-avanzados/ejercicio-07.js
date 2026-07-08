// 1. Aquí defino la función y le digo cómo debe funcionar
function greaterNumber(numberOne, numberTwo) {
  if (numberOne > numberTwo) {
      return numberOne;
  } else {
      return numberTwo;
  }
}

// 2. Y aqí lo compruebo
console.log( greaterNumber(10, 5) );   // Imprime el 10
console.log( greaterNumber(42, 99) );  // Imprime el 99