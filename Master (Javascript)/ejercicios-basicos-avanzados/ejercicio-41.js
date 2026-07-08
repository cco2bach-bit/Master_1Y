function rollDice(caras) {
  // Math.random() me da un número entre 0 y 0.999
  // Lo multiplico por las caras para expandir el rango
  // Math.floor quita los decimales para dejar un número entero
  // Finalmente, sumo 1 para que el dado vaya de 1 a las caras (nunca 0)
  return Math.floor(Math.random() * caras) + 1;
}

console.log("Tirada dado de 6 caras:", rollDice(6));
console.log("Tirada dado de 20 caras:", rollDice(20));