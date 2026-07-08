const alien = {
    name: 'Xenomorph',
    species: 'Xenomorph XX121',
    origin: 'Unknown',
    weight: 180
};

for (const key in alien) {
  // key nos da el nombre de la propiedad (ej: name)
  // alien[key] nos da el valor interno (ej: Xenomorph)
  console.log("La propiedad " + key + " tiene como valor: " + alien[key]);
}