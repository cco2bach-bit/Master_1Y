const placesToTravel18 = [
  { id: 5, name: "Japan" },
  { id: 11, name: "Venecia" },
  { id: 23, name: "Murcia" },
  { id: 40, name: "Santander" },
  { id: 44, name: "Filipinas" },
  { id: 59, name: "Madagascar" },
];

// Recorremos el array de atrás hacia adelante
for (let i = placesToTravel18.length - 1; i >= 0; i--) {
  if (placesToTravel18[i].id === 11 || placesToTravel18[i].id === 40) {
    placesToTravel18.splice(i, 1); // Borra 1 elemento en la posición i
  }
}

console.log(placesToTravel18);